/**
 * Why: Somebody looking for an app thinks in problems, not in project names or technologies.
 * What: The services as cards, each naming what the client gets and linking to a project that shows it.
 * Result: From "I need this" to "he has done this" in one click. Used on the home page and /services.
 * Changelog: 2026-12-26 - Created.
 *            2026-12-27 - The fifth card fills its row on tablets, each row reveals left to right, and the
 *            proof links are body size and sit closer to their label.
 */
import { Link } from 'react-router-dom'

// Where each of the five cards sits: three across, then two wide ones, so both rows are full. On two
// columns the fifth takes a whole row. The ranges make each row arrive left to right; `.reveal-grid`
// alone delays every even card, which in rows of three and two means the middle one, then the left one.
// They need `!` to beat that rule.
const CELLS = [
  'lg:col-span-2',
  'lg:col-span-2 lg:![animation-range:entry_2.5rem_entry_12.5rem]',
  'lg:col-span-2 lg:![animation-range:entry_5rem_entry_15rem]',
  'lg:col-span-3 lg:![animation-range:entry_0rem_entry_10rem]',
  'sm:col-span-2 lg:col-span-3 lg:![animation-range:entry_2.5rem_entry_12.5rem]',
]

/**
 * Input:  items - [{ id, title, text, proof: [{ name, to }] }] from services.js. proofLabel - string.
 *         headingLevel - 2 under a page's h1, 3 under a section's h2.
 * Output: <ul> of cards. `grid-cols-1` and `break-words` let a card be narrower than its longest word,
 *         so nothing is cut off on a phone with 200% text.
 */
export default function ServiceList({ items, proofLabel, headingLevel = 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <ul className="reveal-grid grid grid-cols-1 gap-5 break-words sm:grid-cols-2 lg:grid-cols-6">
      {items.map(({ id, title, text, proof }, i) => (
        <li
          key={id}
          className={`reveal flex flex-col rounded-lg bg-secondary p-6 sm:p-8 ${CELLS[i] ?? 'lg:col-span-3'}`}
        >
          <Heading className="display text-balance text-2xl font-bold leading-tight text-foreground">{title}</Heading>
          <p className="mb-4 mt-3 max-w-[52ch] text-pretty leading-relaxed text-foreground">{text}</p>
          {/* The links' 44px hit area adds 12px of empty space below the text; the negative margin gives it
              back, so the card's padding looks the same top and bottom. */}
          <p className="-mb-3 mt-auto flex flex-wrap items-center gap-x-4 text-muted-foreground">
            <span className="-mr-2">{proofLabel}</span>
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
