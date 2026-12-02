// Add (or remove) an email on the private-group allowlist without redeploying.
//   npm run db:allow-email -- someone@example.com "optional note"
//   npm run db:allow-email -- --remove someone@example.com
// Uses DATABASE_URL from .env. You can also edit the allowed_emails table in Supabase directly.
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const args = process.argv.slice(2);
const remove = args[0] === "--remove";
const [rawEmail, note] = remove ? args.slice(1) : args;
const email = rawEmail?.trim().toLowerCase();

if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error('Usage: npm run db:allow-email -- [--remove] someone@example.com ["note"]');
  process.exit(1);
}

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

async function main() {
  if (remove) {
    const { count } = await prisma.allowedEmail.deleteMany({ where: { email } });
    console.log(count ? `Removed ${email}` : `${email} was not on the list`);
  } else {
    await prisma.allowedEmail.upsert({ where: { email }, update: { note }, create: { email, note } });
    console.log(`Allowed ${email}`);
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
