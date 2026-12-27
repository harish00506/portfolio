/**
 * Why: The journal index and the entry pages each had their own copy of this, and the case studies
 *      printed the raw 2026-10-10.
 * What: `formatDay`, the one way a date is written on the site.
 * Result: "10 Oct 2026" in lists, "10 October 2026" where there is room.
 * Changelog: 2026-12-27 - Created from the two journal copies.
 */

/**
 * Input:  iso - 'YYYY-MM-DD'. month - 'short' (default) or 'long'.
 * Output: string. Read as UTC, so the day is the same on the build machine and in every time zone.
 */
export function formatDay(iso, month = 'short') {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month,
    year: 'numeric',
    timeZone: 'UTC',
  })
}
