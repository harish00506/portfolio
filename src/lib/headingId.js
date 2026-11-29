/**
 * Why: An "On this page" list links to each section by id, but the journal's h2 blocks carry no id
 *      and the case-study chapters are named by their heading text. Ids derived from that text keep
 *      the data files free of ids nobody would maintain.
 * What: Pure helpers that turn heading text into URL-fragment ids.
 * Result: `headingId` slugs one heading; `uniqueHeadingId` adds a numeric suffix when a page repeats
 *         a heading.
 * Changelog: 2026-11-29 - Created.
 */

/**
 * Slugs heading text into an id: lower case, accents dropped, runs of anything else become one '-'.
 *
 * Input:  text - the heading as written, e.g. "Exact paise, on-device encryption".
 * Output: string id, e.g. "exact-paise-on-device-encryption"; '' for text with no letters or digits.
 */
export function headingId(text) {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * An id for `text` not already in `used`, recording it there.
 *
 * Why:  two sections with the same heading would otherwise share an id, and the second link would
 *       jump to the first section.
 * Input:  text - heading text; used - a Set of ids already taken on this page (mutated).
 * Output: the slug, or the slug with '-2', '-3'... appended; 'section' when the slug is empty.
 */
export function uniqueHeadingId(text, used) {
  const base = headingId(text) || 'section'
  let id = base
  for (let n = 2; used.has(id); n += 1) id = `${base}-${n}`
  used.add(id)
  return id
}
