# Venue loading plan (Overture Maps Places)

Status: **loaded 2026-12-08: 3,814 venues from release 2026-11-18.0.** `scripts/venues/export_venues.py` (run by the "Export venues" GitHub workflow) publishes `venues.json` to the `venue-data` branch; Claude upserts it through the Supabase tools. Settings are in `scripts/venues/venue-config.json`. It follows `docs/safety-requirements.md` §1 and `CLAUDE.md` ("Public venues only, from Overture Maps").

**Owner approved (2026-12-03):** the category list below, confidence ≥ 0.8, and dropping places with no `operating_status`. The loader itself is a later slice and has not been started; do not load venues until the owner says to.

## Release and fields (checked against the real data)

Checked read-only on 2026-12-03 against release **`2026-11-18.0`**, `theme=places/type=place` (public bucket `overturemaps-us-west-2`). The loader must re-check the fields and record the release version it loads.

Columns in this release: `id`, `geometry`, `confidence`, `websites`, `emails`, `socials`, `phones`, `brand`, `addresses`, `names`, `operating_status`, `basic_category`, `taxonomy` (`primary`, `hierarchy[]`, `alternates[]`), `version`, `bbox` (`xmin`, `xmax`, `ymin`, `ymax`), `sources`.

- The older `categories` field is **not present**; use `taxonomy`. `basic_category` exists but is too coarse (for example `restaurant`, `home_service`).
- `operating_status` has three values in the launch area: `open`, `permanently_closed`, and **null (21% of all places)**. No `temporarily_closed` appeared.
- Spatial filtering works on `bbox` (row groups are spatially sorted), so the loader can read just the launch area.

Launch area (owner decision): 40.55 to 40.85 N, −112.10 to −111.75 W. That box holds 60,516 places of every kind.

## Filters, in order

1. **Launch bbox** (above).
2. **Category allowlist**, from one config file (planned path `scripts/venues/venue-config.ts`, which will also hold the status and confidence rules, so the owner can change them without touching other code). A place matches if `taxonomy.primary` is listed, or its `taxonomy.hierarchy` contains a listed ancestor (so every `*_restaurant` is covered without listing 100+ cuisines). Explicit exclusions win over matches.
3. **`operating_status = 'open'` only.** Drops `permanently_closed` and null.
4. **Confidence threshold** (see below).
5. **Suppression list:** drop any `id` present in `venue_flags`.

## Approved category list

Included:
- Food and drink: `cafe`, `coffee_shop`, `bakery`, `bubble_tea_shop`, `smoothie_juice_bar`, `ice_cream_shop`, `dessert_shop`, `diner`, `fast_food_restaurant`, and every restaurant type (`restaurant` ancestor).
- Parks and fitness: `park`, `gym`, `sport_or_fitness_facility`, `yoga_studio`.
- Learning and community: `library`, `community_center`, `museum`, `history_museum`, `bookstore`, `college_university`.
- Shopping: `shopping_mall`, `farmers_market`.

Excluded on purpose:
- Lodging, offices, residences, health care, services of any kind, parking, and anything with no `taxonomy`.
- **Bars, pubs, breweries, cocktail bars.** They are public, but alcohol-centred places don't fit a platonic, low-pressure first meeting. **Owner: confirm.**
- `hiking_trail`: trailheads can be isolated, which conflicts with "busy, well-lit public spots".
- `amusement_park`, `mobile_home_park`: they match "park" by name but are not what we mean.

Bars and similar can be added later by editing the config; that needs a new owner decision.

## What the filters remove (launch area, release `2026-11-18.0`)

| Step | Places left |
|---|---|
| Everything in the launch box | 60,516 |
| In the proposed categories | 5,559 |
| …and `operating_status = open` | 4,235 (removes 343 permanently closed and 981 with no status) |
| …and confidence ≥ 0.7 | 3,992 |
| …and confidence ≥ 0.8 | 3,816 |
| …and confidence ≥ 0.9 | 3,668 |

The category list removes the most (about 91% of all places). Within it, the threshold barely matters: 0.7 versus 0.9 differs by about 320 venues, because the venues we want are mostly well-confirmed (median confidence across all places is 0.92).

**Decided: confidence ≥ 0.8**, which keeps 3,816 venues.

**Decided: drop null status.** 981 in-category places have no `operating_status` (216 of them have confidence ≥ 0.8). The safety doc says drop anything "not open". They can be re-added later through the config.

## Suppression without reloading (`venue_flags`)

- Table `venue_flags` (`venue_id` primary key, `reason`, `created_at`) is in the schema now. It is keyed by the Overture id and has **no foreign key** to any venue table, so a reload cannot delete or cascade it.
- A reload must be an upsert keyed on `id`. It never truncates or touches `venue_flags`. Flagged ids are skipped at load time **and** the Share picker query excludes them at read time, so flagging takes effect immediately, before any reload.
- Rows are added by the owner directly (no screen yet). The table has RLS enabled with no policies, like every other table.

## No user coordinates in responses

Anything that returns activities or venues to a client sends only: venue id, venue name, neighborhood, and the rounded distance text from `formatApproxDistance` (`src/lib/distance.ts`). Never a user's latitude or longitude, never an exact distance. A user's location is used server-side to rank and filter, then discarded; it is not stored with the request. This applies when the Nearby query is built (slice 3).

## Venue presentation (later, not built)

Before inviting the group (`docs/safety-requirements.md` §1): note in the UI that a venue is a point or area and not an entrance, and never show "closing soon" without real hours data (Overture's `operating_status` is not opening hours).

## Running the loader

The owner doesn't use a terminal, and the app's `DATABASE_URL`/`DIRECT_URL` live in Vercel. Before the load, decide where the loader runs. Likely: Claude runs it against the Supabase project through the connected Supabase tools. PostGIS is available on Supabase; it is not installed in the Claude sandbox. This is decided at slice 3, after the category list is approved.
