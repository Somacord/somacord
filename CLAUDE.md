# Somacord — instructions for Claude Code

Somacord is a **local social access app for spontaneous, real-world activities**. A person shares something they are already doing (coffee, lunch, a dog walk, studying at a café, the gym) at an approved public place. Nearby people can ask to join. The person sharing approves or declines.

> **Do what you were going to do. Find someone to do it with.**

It is **not** an event planner, a dating app, or a social feed. It is **platonic-first**: no swiping, no romantic filters, no dating prompts.

**Current phase:** private group only. Invite-only access; no public launch, no billing yet.

> This repo replaces an earlier, unrelated concept (a marketplace of organizer-run microadventures with Stripe Connect and Mapbox). That code and its decisions do **not** apply here. Do not reintroduce "Organizer", "Participant", paid activity listings, or platform fees.

## Read these first (in order)

1. `docs/ux-blueprint.md` — screens, customer journey, copy system, safety, membership. **Source of truth for the product and UI copy.**
2. `docs/brand-identity.md` — brand strategy, palette, typography, logo, voice.
3. `docs/safety-requirements.md` — **proposed** safety additions that extend `docs/ux-blueprint.md` §8 (they do not replace it). Phased: see the product rules below.
4. `docs/originals/` — the original .docx files, for reference only.

If the two docs disagree, **the UX blueprint wins for in-product wording and screens**; the brand guide wins for palette, typography, logo, and brand voice. Known case: the brand guide calls a screen "Post a Pass"; in the interface use "Share what you're doing". If something is still ambiguous, ask rather than guess.

## The five-second test

A first-time user should understand: *"These are people nearby doing everyday things. I can ask to join them — or share what I'm already doing."* If a design makes people think they must organize an event or that this is a dating app, it has drifted.

## Core flow

Nearby → Activity details → **Ask to join** → host approves → temporary chat → check-in → private "How did it go?"

Share flow: **What are you up to?** → pick activity → pick an approved public venue → pick time (Now / In 30 minutes / In 1 hour) → preview → **Share activity**.

Navigation (4 items, to be validated in testing): **Nearby · Share · Messages · Profile**. No social feed, follower counts, likes, or public live-location dots.

## Non-negotiable product rules

- **Public venues only, from Overture Maps.** The venue picker offers only approved Overture Maps Places records in approved categories (café, restaurant, park, library, gym, etc.). No custom pins, no typed street addresses.
- **No live location is ever shown to other users.** Show venue, neighborhood, and approximate distance only.
- **Approval before connection.** A request is never an automatic acceptance. Chat opens only after approval, is temporary, and closes after the meetup.
- **Safety is core, never paywalled.** Report, block, trusted-contact sharing, SOS, and check-in apply to everyone. Paid tiers (later) may add choice, not basic protection.
- **Be honest about safety.** Never claim "100% safe" or imply a verification badge guarantees a safe person or meetup.
- **GPS arrival check-in must be transparent.** Explicit permission, stated purpose, timing, retention, and user controls. Never describe location checks as silent or invisible, and never assume consent.
- **No manipulative urgency, FOMO, or exclusivity.** Notifications are specific and user-controlled.
- **Safety requirements are phased. Build only what is marked Slice 1 until I say otherwise.** (`docs/safety-requirements.md`; where it conflicts with the blueprint, ask.)
- **Do not invent features** beyond what the two docs describe. Anything under "Decisions to lock" in `docs/ux-blueprint.md` §11 is undecided: ask before choosing.

## Membership (later, not in the private-group phase)

Free: browse and join 1–2 hangouts per week. Passholder: unlimited sharing, neighborhood alerts, extra filters (e.g. ID-verified-only). Do not build billing yet. Lead with the core value; "Access Pass" / "Passholder" must not be the first thing a new user has to understand. Exact limits and offer are unvalidated.

## Copy rules

- Plain, ordinary words: coffee, lunch, walk, gym, study, join, nearby. Verbs: See, Share, Ask, Join, Approve, Meet, Check in.
- Buttons name the action: "Ask to join", not "Submit request". Use "activity", never "event". Prefer "person sharing" to "host".
- Warm, low-pressure, practical. Not flirty, not salesy. Apple-*inspired* clarity — never copy Apple's wording.
- Airbnb is a reference for **principles only** (effortless discovery, scannable cards, one clear action, visible trust). Do not copy its layout, icons, colors, cards, or navigation.
- **Keep all user-facing strings in one module (`src/lib/copy.ts`)** so wording changes happen in one place. Key states and microcopy are in `docs/ux-blueprint.md` §7.

## Design tokens (proposed — not yet contrast-tested)

| Token | Hex | Use |
|---|---|---|
| Ink Navy | `#172B4D` | Wordmark, headings, nav, body text on light |
| Electric Blue | `#3B82F6` | Primary actions, links, selected states |
| Warm Coral | `#FF6B5A` | Sparing accent for invitations. Never the default action color, never a safety/error color |
| Soft Cream | `#FFF7ED` | Background / surface |
| Slate | `#526174` | Secondary text, dividers |
| White | `#FFFFFF` | Cards |

- Rough balance: 55% Cream/White, 25% Navy, 15% Blue, 5% Coral.
- Create **separate semantic tokens** for success, warning, error, and verification. Do not rely on brand colors to communicate safety.
- Check WCAG contrast (Electric Blue on Cream/White is risky for small text), color-vision accessibility, and dark mode.
- Type: **Inter** (or comparable neutral sans). Semibold/bold headlines, regular body, clear numerals for times and distances.
- Photography: real, candid, public-place, small groups or pairs. No staged corporate shots, no romantic-couple cues. Until real photos exist, use neutral placeholder blocks.
- Logo: wordmark-led. No generic location pins, no hearts. Not yet designed.

## Tech stack (proposed — confirm before large commitments)

- Next.js (App Router, TypeScript) on Vercel, Tailwind CSS.
- Supabase Postgres via Prisma. Pooled `DATABASE_URL` for runtime, direct `DIRECT_URL` for migrations. Enable **PostGIS** for venue distance queries.
- Overture Maps Places loaded into our own `venues` table (it is open Parquet data, not a live API). Load a launch-area subset with a script in `scripts/`. Record Overture release and attribution requirements.
- Auth.js with **Google sign-in only** (no email/password, no magic link). Private-group phase: **invite allowlist** (`allowed_emails` table) checked at sign-in against the Google-verified email; site is `noindex`.
- Map display library is undecided (Overture provides data, not tiles). Ask before choosing.
- Not yet: payments, identity verification vendor, push notifications.
- Next.js here may have breaking changes versus your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing code.

## Secrets

Never commit `.env` or real keys. Keep `.env.example` with placeholders only. Real values live in Vercel and in each developer's local `.env`.

## Working style

- Build in small vertical slices and show each before moving on. First slice: **Nearby → Share → Ask to join → Approve**, with the Overture venue picker.
- Build mobile and desktop together; mobile is primary.
- Prototype and test the five items in `docs/ux-blueprint.md` §10 before polishing.
- Open a branch and PR for each slice; don't push to `main` directly.
