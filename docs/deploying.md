# Deploying and database migrations

## What a deploy does

Vercel runs `npm run build`, which is:

```
next build && node scripts/migrate-deploy.mjs
```

The app is built first. Only if that succeeds does `scripts/migrate-deploy.mjs` apply pending database migrations, and only if that succeeds does Vercel publish the new version. `vercel.json` pins the build command so a Vercel dashboard override can't skip the migration step.

## When migrations run

**Only on production deploys.** The script reads `VERCEL_ENV`; anything other than `production` (PR previews, local builds) prints "Skipped" and exits 0 without connecting to any database. A PR preview cannot change your real database.

It connects with `DIRECT_URL` (the direct Supabase connection, never the pooled one). If `DIRECT_URL` is missing in production, the build fails.

## Rules for writing migrations

1. **Every `migration.sql` must start with `BEGIN;` and end with `COMMIT;`.** Prisma does not wrap a migration in a transaction, so without this a failure halfway leaves the first statements applied. The script refuses to run any pending migration that isn't wrapped, and fails the build with the names.
2. Don't put statements that can't run in a transaction inside (for example `CREATE INDEX CONCURRENTLY`). Those need a separate, deliberate process.
3. Migrations must be additive and backwards compatible (add tables or columns; don't drop or rename in the same release). The new schema goes live just before the new code does, and the previous version keeps running if the build fails after migrating.
4. Never edit a migration that has already been applied. Add a new one.

## What the script does, in order

1. **Skip** unless `VERCEL_ENV` is `production`.
2. **Baseline** (one time, only if SQL was run by hand): a migration is recorded as *already applied* only when **all** of these are true: Prisma has no finished record of it, and **every** table that migration creates already exists. It is a bookkeeping write to `_prisma_migrations`; it does not run, change, delete or overwrite anything in your tables. If only some of a migration's tables exist, the build **fails** with a "half-applied" message and changes nothing.
3. **Retry a failed migration:** if Prisma has a record of a migration that started but never finished, the script marks it *rolled back* only when that migration's file is wrapped in `BEGIN`/`COMMIT` (so the database rolled everything back). Then it is attempted again. If the file isn't wrapped, the build fails and does nothing.
4. **Refuse unwrapped** pending migrations.
5. **`prisma migrate deploy`**, which takes a Postgres advisory lock. If two production builds overlap, the second waits, then finds nothing left to apply, so a migration is never applied twice.

The script never runs `migrate reset`, never drops anything, and never edits or removes rows.

## If a production migration fails

The build turns red in Vercel and **nothing is deployed**; the live site keeps running the previous version, and (because migrations are wrapped) the database is unchanged.

1. In Vercel, open the project, click **Deployments**, and click the failed one (red). Open **Build Logs** and find the lines starting with `[migrate]` and the Prisma error below them.
2. Copy that text and send it to Claude. Claude will fix the migration in a new pull request.
3. Merge the fix (**Merge pull request**, then **Confirm merge**). Vercel deploys again by itself; the script marks the failed attempt rolled back and retries.
4. Do not paste SQL into Supabase to "fix" it unless Claude asks you to.

If the log says a migration looks **half-applied**, don't redeploy; send the log to Claude first.

## If the build can't reach the database

A connection error naming `db.<project>.supabase.co` usually means Vercel can't reach Supabase's direct address (it can be IPv6-only). Use the **Session pooler** string for `DIRECT_URL` instead: in Supabase click **Connect**, choose **Session pooler**, copy the string, then in Vercel go to **Settings** > **Environment Variables**, edit `DIRECT_URL` (Production), save, and redeploy. Do not use the Transaction pooler (port 6543) for `DIRECT_URL`; it breaks the lock.
