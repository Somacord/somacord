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

## 5. Non-code: rules, report review, and privacy

These three are owner decisions, not Claude Code tasks. Claude Code only builds the places in the app where they appear (see "What the app needs" at the end of this section). All three are needed before a public launch. A lightweight draft of the first two is needed **before inviting even a small test group**, because Somacord brings strangers together in public places.

### 5.1 Community rules

Plain, everyday wording that matches Somacord's calm, non-dating tone.

- **Non-negotiables, in plain language:** meet only at the public venue shown; no harassment; no solicitation; no pressure to move somewhere else; no misleading profiles; no pattern of no-shows.
- **Concrete enforcement:** say what happens for minor friction versus severe violations. For example: a warning, a temporary pause, or permanent removal and blocking. The owner decides the exact steps.
- **Scannable:** a short summary inside the app where people evaluate a plan or report a concern, linking to the full rules. Do not turn onboarding into a legal wall.
- **Before inviting a test group:** a one-page draft is enough.

### 5.2 Who reviews reports

You do not need a large trust-and-safety team on day one. You do need **one named owner before anyone outside your core circle uses the app**.

- **Named owner:** [OWNER TO FILL IN: name and contact]. This person monitors incoming reports and blocks.
- **Target response time during testing:** [OWNER TO FILL IN].
- **Simple triage:** immediate safety, harassment, or threat reports are reviewed first, and the account can be suspended while reviewing. Routine feedback and no-show flags are reviewed afterward.
- **Urgent escalation:** [OWNER TO FILL IN: what happens when someone reports an immediate danger, and what the app tells them to do. Do not imply emergency services are contacted automatically unless that is true.]
- **Log patterns privately:** track repeat reports, blocks, and no-shows internally for account review. Never show raw scores to users.
- **Before inviting a test group:** the owner and response time must be named.

### 5.3 Privacy policy

The blueprint already says location permissions, arrival check-ins, retention, and safety features need legal and privacy review before launch.

- **Data map first:** a plain-English list of everything collected or processed, why it is needed, and how long it is kept. Likely categories: approximate location and distance, optional arrival check-ins, temporary chat messages, verification and liveness data (if added), and block and report records.
- **Match actual behavior:** the policy must describe what the build really does. For example: no live GPS dots, chats close after meetups, no silent background tracking unless explicitly consented to and built. Rewrite it whenever the build changes.
- **Legal review before public launch:** have a lawyer or privacy counsel familiar with consumer apps and location, biometric, and safety disclosures review the draft and the terms.
- **Order:** map data flows from the finished build, then draft, then legal review.

### Practical order

1. **Before inviting a test group:** one-page community rules draft; a named report owner and a response time; tell members it is an early build with a small group and how to report a problem.
2. **Before public launch:** data map from the finished build; refined rules and escalation steps; legal review of the privacy policy and terms.

### What the app needs (this is the Claude Code part)

**Slice 1: build now**
- Only the `blocks` and `reports` tables in the data model (see section 4). A report row records who reported whom, when, and why. No screens.

**Before inviting the group: do NOT build yet**
- A short community-rules summary shown where people view a plan and where they report a concern, linking to a full rules page.
- The report and block screens, and the owner/admin view of reports.
- Placeholder pages for the full rules and the privacy policy. Do not write the legal text for the owner.

**Phase rule for Claude Code:** in the first PR that adds this file, build only the Slice 1 items from sections 1, 2, 3 and 4 and the table-only item above. Everything else waits until the owner says to start that phase.

## Open questions for the owner

- Which venue categories exactly? (Claude Code proposes a list; owner approves.)
- Confidence threshold and what to do with venues just under it.
- How long chats and post-meetup answers are kept.
- Who is the named report owner during the private phase, and what response time? (Section 5.2.)
- What are the enforcement steps for minor versus severe violations? (Section 5.1.)
