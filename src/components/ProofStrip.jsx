/**
 * Why: A recruiter decides in seconds. The strongest evidence sat inside the case studies, where only
 *      somebody already convinced would find it.
 * What: A row of figures, each one a link to the case study that states it.
 * Result: Proof on the first screen, one click from its source. The whole tile is the link.
 * Changelog: 2026-12-26 - Created with the Pine Switchroom redesign.
 *            2026-12-27 - Tiles restack instead of cutting figures off at large text sizes, and give
 *            slightly when pressed.
 */
import { Link } from 'react-router-dom'

/**
 * Input:  items - [{ slug, name, value, label }], as exported by portfolio.js as `homeProof`.
 * Output: <ul> of linked figures.
 */
export default function ProofStrip({ items }) {
  // The column minimum is in rem, so three columns become fewer when the reader enlarges text.
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))]">
      {items.map(({ slug, name, value, label }) => (
        <li key={slug} className="press">
          <Link
            to={`/works/${slug}`}
            data-spotlight
            data-cursor="Read case study"
            className="spotlight group relative flex h-full flex-wrap items-baseline justify-between gap-x-4 gap-y-2 overflow-hidden rounded-lg bg-secondary px-5 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:block sm:px-6 sm:py-5"
          >
            <span className="display block text-4xl font-bold leading-none text-foreground transition-colors group-hover:text-primary sm:text-5xl">
              {value}
            </span>
            <span className="block min-w-0 flex-1 basis-32 text-right text-sm leading-snug text-muted-foreground sm:mt-3 sm:text-left">
              {label}
              <span className="block font-semibold text-foreground">{name}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
