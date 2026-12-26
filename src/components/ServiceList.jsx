/**
 * Why: Somebody looking for an app thinks in problems, not in project names or technologies.
 * What: The services as cards, each naming what the client gets and linking to a project that shows it.
 * Result: From "I need this" to "he has done this" in one click. Used on the home page and /services.
 * Changelog: 2026-12-26 - Created.
 */
import { Link } from 'react-router-dom'

/**
 * Input:  items - [{ id, title, text, proof: [{ name, to }] }] from services.js. proofLabel - string.
 *         headingLevel - 2 under a page's h1, 3 under a section's h2.
 * Output: <ul> of cards.
 */
export default function ServiceList({ items, proofLabel, headingLevel = 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <ul className="reveal-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
      {items.map(({ id, title, text, proof }, i) => (
        // Three across, then two wide ones, so five cards fill both rows.
        <li
          key={id}
          className={`reveal flex flex-col rounded-lg bg-secondary p-6 sm:p-8 ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`}
        >
          <Heading className="display text-2xl font-bold leading-tight text-foreground">{title}</Heading>
          <p className="mb-4 mt-3 max-w-[52ch] leading-relaxed text-foreground">{text}</p>
          <p className="mt-auto flex flex-wrap items-center gap-x-4 text-sm text-muted-foreground">
            {proofLabel}
            {proof.map(({ name, to }) => (
              <Link
                key={to}
                to={to}
                className="inline-flex min-h-11 items-center rounded-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {name}
              </Link>
            ))}
          </p>
        </li>
      ))}
    </ul>
  )
}
