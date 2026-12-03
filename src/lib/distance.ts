import { copy } from "@/lib/copy";

const METERS_PER_MILE = 1609.344;

/**
 * Coarse distance for display (docs/safety-requirements.md §2). The only distance text users
 * ever see. Exact values must never reach the client or an API response, so call this on the
 * server and send only the returned string.
 *
 * Buckets: under 0.5 mi · about 1 mi (0.5 to under 1.5) · whole miles up to 9 · 10+.
 */
export function formatApproxDistance(meters: number): string {
  if (!Number.isFinite(meters) || meters < 0) throw new RangeError("distance must be a non-negative number");
  const miles = meters / METERS_PER_MILE;
  if (miles < 0.5) return copy.distance.underHalfMile;
  if (miles < 1.5) return copy.distance.aboutOneMile;
  if (miles < 9.5) return copy.distance.aboutMiles(Math.round(miles));
  return copy.distance.tenPlusMiles;
}
