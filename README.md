# Somacord

A local social access app for spontaneous, real-world activities. Share what you're already doing; nearby people can ask to join; you decide who comes. Platonic-first, public places only.

Currently a private-group build. See [`CLAUDE.md`](CLAUDE.md) for project rules and [`docs/`](docs/) for the UX blueprint and brand identity guide.

## Layout

```
CLAUDE.md                    Instructions for Claude Code (start here)
docs/ux-blueprint.md         Screens, journey map, copy system, safety
docs/brand-identity.md       Brand strategy, palette, typography, voice
docs/originals/              Original .docx files
src/lib/copy.ts              Every user-facing string
src/lib/auth.ts              Auth.js (Resend magic link) + invite-only check
src/app/globals.css          Design tokens (palette, Inter, semantic colours)
prisma/                      Schema and migrations
scripts/                     allow-email, check-contrast (Overture loader comes later)
```

## Local setup

```bash
npm install
cp .env.example .env     # then fill in real values; .env is git-ignored
npm run db:migrate       # applies prisma/migrations to DIRECT_URL (needs PostGIS-capable Postgres)
npm run db:allow-email -- you@example.com   # invite yourself
npm run dev
```

### Environment variables (set the same names in Vercel)

| Name | What it is |
|---|---|
| `DATABASE_URL` | Supabase **pooled** connection string (port 6543), used at runtime |
| `DIRECT_URL` | Supabase **direct** connection string (port 5432), used by migrations |
| `AUTH_SECRET` | Random secret for Auth.js (`npx auth secret`) |
| `AUTH_RESEND_KEY` | Resend API key |
| `EMAIL_FROM` | Sender on a domain verified in Resend |

## Private-group phase

Only emails in the `allowed_emails` table can sign in. Add or remove people with
`npm run db:allow-email -- [--remove] person@example.com`, or edit the table in Supabase.
The allowlist is checked when a sign-in link is requested, again when it is clicked, and on every
signed-in page load, so removing an email ends access immediately. The whole site is `noindex`
(response header, meta tag and `robots.txt`).

## Design tokens

Brand colours and semantic colours (success, warning, error, verification) are Tailwind theme tokens in
`src/app/globals.css`. Electric Blue alone does not pass WCAG for small text, so buttons and links use the
darker derived `blue-strong`. Run `npm run check:contrast` to re-check every pair.
