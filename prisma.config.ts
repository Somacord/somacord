import "dotenv/config";
import { defineConfig } from "prisma/config";

// The CLI (migrate, db pull, studio) uses the DIRECT connection, not the pooled one.
// Falls back to "" so `prisma generate` (run on install, e.g. on Vercel) works before the
// variable exists; only commands that actually connect need it.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: process.env.DIRECT_URL ?? "" },
});
