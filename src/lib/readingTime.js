/**
 * Why: A Laws of UX audit (Goal-Gradient Effect, Working Memory) found the long pages gave a reader
 *      no idea how long they were: the Rekhon case study runs 13 phone screens with no reading time
 *      and no contents list. Both need to know how much prose a page holds.
 * What: Pure helpers that count the words in a page's data and turn them into minutes.
 * Result: `countWords` walks strings, arrays and objects, skipping code and references;
 *         `readingMinutes` rounds to whole minutes; `contentsWorthShowing` decides when a page is
 *         long enough for an "On this page" list.
 * Changelog: 2026-11-29 - Created.
 */

// Keys whose values are not read as prose: code, file and link targets, ids and version stamps.
const SKIP_KEYS = new Set(['code', 'filename', 'language', 'src', 'href', 'ref', 'slug', 'id', 'asOf', 'version', 'source'])

// A common estimate for reading on screen. A round, stated figure so the number is explainable.
export const WORDS_PER_MINUTE = 230

/**
 * Counts the words a reader would read in a piece of page data.
 *
 * Why:  the data is nested (a case study's `star`, a journal entry's `body` blocks), and counting
 *       the rendered DOM would need a browser at build time.
 * Input:  value - a string, an array, or a plain object, nested to any depth.
 * Output: number of whitespace-separated words, ignoring SKIP_KEYS; 0 for anything else.
 */
export function countWords(value) {
  if (typeof value === 'string') return value.split(/\s+/).filter(Boolean).length
  if (Array.isArray(value)) return value.reduce((n, v) => n + countWords(v), 0)
  if (value && typeof value === 'object') {
    return Object.entries(value).reduce((n, [k, v]) => (SKIP_KEYS.has(k) ? n : n + countWords(v)), 0)
  }
  return 0
}

/**
 * Whole minutes to read `words` words, never less than 1.
 *
 * Input:  words - a word count (from countWords).
 * Output: integer minutes.
 */
export function readingMinutes(words) {
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}

/**
 * Whether a page is long enough to need an "On this page" list.
 *
 * Why:  on a one-minute case study a contents list is longer than the reason for it; one shared
 *       rule keeps case studies and journal posts consistent.
 * Input:  sections - how many linkable sections the page has; minutes - its reading time.
 * Output: true for at least 4 sections and at least 3 minutes.
 */
export function contentsWorthShowing(sections, minutes) {
  return sections >= 4 && minutes >= 3
}
