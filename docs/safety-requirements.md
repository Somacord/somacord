# Somacord safety requirements

Status: **proposed additions** to `docs/ux-blueprint.md` §8 ("Safety must feel built in"). They extend it; they do not replace it. Where this file and the blueprint conflict, ask the owner. Safety language and data-retention details need review by product, privacy, and legal specialists before any public launch. Nothing here is a guarantee of safety, and no copy may claim one.

Source: a safety brainstorm the owner pasted from another AI chat. It has not been validated with users or specialists. Treat Overture field names below as **to be verified** against the Overture release actually loaded.

## How to read the phases

- **Slice 1** — build now, because it shapes the data model and the venue loader.
- **Before inviting the group** — build before anyone but the owner uses the app.
- **Before any public launch** — later; do not build yet, but do not make decisions that block it.
- **Non-code** — owner and advisors, not Claude Code.

## 1. Venues (Overture Maps)

**Slice 1**
- **Category allowlist.** Load only public, everyday venue categories: cafés, restaurants, libraries, parks, and similar. Exclude lodging, offices, residences, and uncategorized or ambiguous entries. Keep the allowlist in one config file, so the owner can change it without code changes elsewhere. Show the owner the proposed list for approval before loading.
- **Status and confidence filter.** Drop venues whose `operating_status` is not open (for example permanently or temporarily closed) and venues below a confidence threshold. Pick the threshold by looking at real data for the launch area, and tell the owner what it removes.
- **Verify field names first.** Overture's Places schema has changed between releases (for example `taxonomy` versus the older `categories`). Check the fields against the release you load and record the release version.
- **Local suppression list.** A `venue_flags` table (or a `suppressed` column) keyed by venue id, so a venue can be hidden from the picker without reloading Overture. A reload must not undo suppressions.

**Before inviting the group**
- Venue hours: Overture's `operating_status` says whether a place operates, not whether it is open right now. Do **not** show "closing soon" warnings unless we have reliable hours data. Until then, gently encourage meeting at busy, well-lit public spots in plain copy.
- Note in the UI where a venue is a point or area, not a specific entrance, so people agree on where to meet using the chat.

## 2. Location privacy

**Slice 1**
- No live location is ever shown to other users (already a rule).
- **Round distances.** Show coarse distances (for example "about 1 mile"), never exact figures. Show a neighborhood, not coordinates. Never expose user coordinates in API responses, only venue ids and rounded distances.
- **Time-box visibility.** Activities expire automatically. Closed chats become read-only or are deleted per the retention rule.

**Before inviting the group**
- Any arrival check-in is **explicit and opt-in**: clear permission prompt, stated purpose, timing, retention, and a way to turn it off. No silent or background tracking. Do not describe location checks as invisible.

## 3. Identity, approval, and pre-meetup trust

**Slice 1**
- Approval is required before a chat opens (already a rule). The request note is optional and short.
- Slice 1 is 1-on-1 only. When groups are added later, show capacity clearly on the card and the detail screen.

**Before any public launch**
- Selfie/liveness checks and optional ID badges, with copy that says plainly what each one verifies and never claims it guarantees safety.

## 4. During and after a meetup

**Slice 1 (data model only)**
- Design tables so **blocks** and **reports** exist from the start. A block or report immediately ends visibility between the two people and closes any open chat. Reports are visible only to the owner/admins.

**Before inviting the group**
- Block and report reachable from profiles, the temporary chat, and the post-meetup screen.
- Post-meetup private check: "Did they show up, and did you feel safe?" Answers are private.

**Before any public launch**
- **Trusted contact sharing:** a one-tap summary (venue name, time window, who they're meeting) sent to a person the user chooses.
- **SOS and help** within one or two taps from an active meetup screen, without cluttering the calm everyday UI. Decide the exact behavior with safety advisors; do not imply emergency services are contacted automatically unless that is true.
- **Internal risk signals:** repeated no-shows, blocks, reports, or boundary violations feed an internal review queue. They are never shown as public scores or ratings.

## 5. Non-code, before inviting people or launching

- Community guidelines: no solicitation, harassment, pressure to move off-venue, or misrepresentation.
- A written human review process for urgent safety reports: who gets notified and how fast.
- A privacy and retention policy covering location, check-in, verification, and chat data: what is stored, for how long, how deletion works. Review with legal/privacy specialists.
- For the private-group phase, tell members plainly that this is an early build with a small group, and how to report a problem.

## Open questions for the owner

- Which venue categories exactly? (Claude Code proposes a list; owner approves.)
- Confidence threshold and what to do with venues just under it.
- How long chats and post-meetup answers are kept.
- Who reviews reports during the private phase?
