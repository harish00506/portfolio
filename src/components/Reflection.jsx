/**
 * Why: Saying what you would change shows judgement, and it keeps a case study honest about the gaps a
 *      reviewer would otherwise find for themselves in the code.
 * What: The "What I would do differently" section near the end of a project page.
 * Result: A short list of concrete changes, or nothing when the project has none recorded.
 * Changelog: 2026-09-12 - Created for the Switchboard case-study layout.
 *            2026-11-29 - Removed the "Looking back" eyebrow above the heading.
 *            2026-11-29 - Heading text and id exported as reflectionHeading for the case-study contents list.
 *            2026-12-27 - Same line length and ink as the chapters above.
 */

// The section's heading and its id, exported so a page's "On this page" list links here with the
// same words the heading shows.
export const reflectionHeading = { id: 'reflection-title', label: 'What I would do differently' }

/**
 * Reflection section.
 *
 * Input:  items - string[] of reflections, in reading order.
 * Output: <section>, or null when there are no items.
 */
export default function Reflection({ items = [] }) {
  if (!items.length) return null

  return (
    <section
      aria-labelledby={reflectionHeading.id}
      className="rounded-lg bg-secondary p-6 sm:p-10"
    >
      <h2
        id={reflectionHeading.id}
        className="display text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl"
      >
        {reflectionHeading.label}
      </h2>
      <ul className="mt-8 space-y-4">
        {items.map((item) => (
          <li key={item} className="flex max-w-[52ch] gap-4 text-lg leading-relaxed text-foreground">
            <span aria-hidden className="mt-3 h-1.5 w-1.5 flex-none bg-primary" />
            <span className="min-w-0">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
