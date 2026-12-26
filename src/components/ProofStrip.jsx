/**
 * Why: A recruiter decides in seconds. The strongest evidence sat inside the case studies, where only
 *      somebody already convinced would find it.
 * What: A row of figures, each one a link to the case study that states it.
 * Result: Proof on the first screen, one click from its source. The whole tile is the link.
 * Changelog: 2026-12-26 - Created with the Pine Switchroom redesign.
 */
import { Link } from 'react-router-dom'

/**
 * Input:  items - [{ slug, name, value, label }], as exported by portfolio.js as `homeProof`.
 * Output: <ul> of linked figures.
 */
export default function ProofStrip({ items }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-3">
      {items.map(({ slug, name, value, label }) => (
        <li key={slug}>
          <Link
            to={`/works/${slug}`}
            data-spotlight
            data-cursor="Read case study"
            className="spotlight group relative flex h-full items-baseline justify-between gap-4 overflow-hidden rounded-lg bg-secondary px-5 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:block sm:px-6 sm:py-5"
          >
            <span className="display block text-4xl font-bold leading-none text-foreground transition-colors group-hover:text-primary sm:text-5xl">
              {value}
            </span>
            <span className="block text-right text-sm leading-snug text-muted-foreground sm:mt-3 sm:text-left">
              {label}
              <span className="block font-semibold text-foreground">{name}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
