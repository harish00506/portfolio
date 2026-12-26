/**
 * Why: Case studies run to a dozen phone screens, and nothing said how much was left (Goal-Gradient).
 * What: A thin bar under the navbar that fills as the enclosing `.reading` article is read.
 * Result: Pure CSS (a view timeline on the article, see index.css), so it measures the article and not
 *         the footer below it. Browsers without scroll timelines show no bar.
 * Changelog: 2026-12-26 - Created.
 */

/** Input: none; must be rendered inside an element with the `reading` class. Output: decorative <div>. */
export default function ReadingProgress() {
  return <div aria-hidden="true" className="reading-progress" />
}
