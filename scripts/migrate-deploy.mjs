// Applies database migrations during a Vercel PRODUCTION build, and only then.
//
// - Preview deploys and local builds skip it, so a PR preview can never change the real database.
// - Uses DIRECT_URL (the direct Supabase connection), not the pooled one.
// - Any failure exits non-zero, which fails the Vercel build, so the broken version is never deployed.
// - Two builds overlapping: Prisma takes a Postgres advisory lock while migrating, so the second
//   build waits, then finds nothing left to apply. A migration is never applied twice.
// - Prisma does NOT wrap a migration in a transaction. Every migration file must start with BEGIN; and end with
//   COMMIT; so a failure leaves nothing half-applied. This script refuses to run an unwrapped pending migration.
//   Because a wrapped failure rolls back completely, a migration Prisma marks "failed" is safely marked rolled
//   back and retried on the next deploy (after you fix the file). See docs/deploying.md.
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { readdirSync, readFileSync } from "node:fs";

const require = createRequire(import.meta.url);

const env = process.env.VERCEL_ENV;
if (env !== "production") {
  console.log(`[migrate] Skipped: VERCEL_ENV is "${env ?? "unset"}". Migrations only run on production deploys.`);
  process.exit(0);
}

const url = process.env.DIRECT_URL;
if (!url) {
  console.error("[migrate] FAILED: DIRECT_URL is not set. Add it in Vercel > Settings > Environment Variables (Production).");
  process.exit(1);
}

// One-time baseline. If someone already ran a migration's SQL by hand, its tables exist but Prisma has no
// record of it, and `migrate deploy` would fail with "already exists". Record it as applied, but only when
// ALL of that migration's tables exist and Prisma has not tracked it yet. A partial set fails loudly.
const KNOWN = {
  "20261202000000_init": ["allowed_emails", "users", "accounts", "sessions", "verification_tokens"],
  "20261203000000_safety_tables": ["blocks", "reports", "venue_flags"],
};

const prisma = (args) => spawnSync(process.execPath, [require.resolve("prisma/build/index.js"), ...args], { stdio: "inherit", env: process.env });

async function baseline() {
  const { default: pg } = await import("pg");
  const client = new pg.Client({ connectionString: url });
  await client.connect();
  try {
    const tracked = await client.query("select to_regclass('public._prisma_migrations') as t");
    const done = new Set();
    if (tracked.rows[0].t) {
      const r = await client.query("select migration_name from _prisma_migrations where finished_at is not null");
      r.rows.forEach((row) => done.add(row.migration_name));
    }
    const toBaseline = [];
    for (const [name, tables] of Object.entries(KNOWN)) {
      if (done.has(name)) continue;
      const present = [];
      for (const t of tables) {
        const r = await client.query("select to_regclass($1) as t", [`public.${t}`]);
        if (r.rows[0].t) present.push(t);
      }
      if (present.length === tables.length) toBaseline.push(name);
      else if (present.length > 0) {
        throw new Error(`Migration ${name} looks half-applied (found ${present.join(", ")}; expected ${tables.join(", ")}). Fix the database by hand, then redeploy.`);
      } else break; // nothing from this one on exists yet: let migrate deploy apply it and everything after it
    }
    const failed = tracked.rows[0].t
      ? (await client.query("select migration_name from _prisma_migrations where finished_at is null and rolled_back_at is null order by 1")).rows.map((x) => x.migration_name)
      : [];
    return { toBaseline, failed, done };
  } finally {
    await client.end();
  }
}

let toBaseline, failed, done;
try {
  ({ toBaseline, failed, done } = await baseline());
} catch (e) {
  console.error(`[migrate] FAILED: ${e.message}`);
  process.exit(1);
}
for (const name of toBaseline) {
  console.log(`[migrate] ${name}: tables already exist but are not tracked. Recording it as applied.`);
  const r = prisma(["migrate", "resolve", "--applied", name]);
  if (r.status !== 0) {
    console.error(`[migrate] FAILED to record ${name} as applied.`);
    process.exit(r.status ?? 1);
  }
}

const isWrapped = (sql) => /^(\s|--[^\n]*\n)*BEGIN;/i.test(sql) && /COMMIT;\s*$/i.test(sql);
const sqlOf = (name) => readFileSync(`prisma/migrations/${name}/migration.sql`, "utf8");

// A previously failed migration: safe to retry only if it was wrapped (so it rolled back completely).
for (const name of failed) {
  if (!isWrapped(sqlOf(name))) {
    console.error(`[migrate] FAILED: ${name} failed earlier and is not wrapped in BEGIN/COMMIT, so it may be half-applied. Fix the database by hand.`);
    process.exit(1);
  }
  console.log(`[migrate] ${name} failed earlier but was wrapped in a transaction, so it rolled back. Marking it rolled back and retrying.`);
  const rr = prisma(["migrate", "resolve", "--rolled-back", name]);
  if (rr.status !== 0) process.exit(rr.status ?? 1);
}

// Refuse to run any pending migration that is not wrapped in a transaction.
const handled = new Set([...done, ...toBaseline]);
const unwrapped = readdirSync("prisma/migrations", { withFileTypes: true })
  .filter((d) => d.isDirectory() && !handled.has(d.name))
  .map((d) => d.name)
  .filter((name) => !isWrapped(sqlOf(name)));
if (unwrapped.length) {
  console.error(`[migrate] FAILED: these migrations must start with BEGIN; and end with COMMIT;: ${unwrapped.join(", ")}`);
  process.exit(1);
}

console.log("[migrate] Running prisma migrate deploy on production...");
const r = prisma(["migrate", "deploy"]);
if (r.status !== 0) {
  console.error("[migrate] FAILED: a migration did not apply. The build is stopped and nothing was deployed.");
  process.exit(r.status ?? 1);
}
console.log("[migrate] Done.");
