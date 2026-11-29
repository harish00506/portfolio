/**
 * Why: Rekhon is spread over four pages (case study, app, documents, design proposals). A Laws of UX
 *      audit found that none of them showed the other three or which one you were on, and each page
 *      linked onward with its own differently worded buttons (Mental Model, Hick's Law).
 * What: The local navigation between the pages one project spans, shown at the top of each of them.
 * Result: One row of links, the current page marked and not linked. Renders nothing for a project
 *         that has only a case study.
 * Changelog: 2026-11-29 - Created.
 */
import { Link } from 'react-router-dom'

const itemClass = 'inline-flex min-h-11 items-center text-base'

/**
 * Project sub-navigation.
 *
 * Why the page passes `current` instead of this reading the router: the page knows which one it is
 *     on the server and the client alike, so the marked item is in the prerendered HTML and cannot
 *     cause the hydration mismatch Navbar has to work around.
 * Input:  name      - the project's display name, for the nav's accessible label.
 *         pages     - [{ to, label }] in reading order, from `projectPages()` in portfolio.js.
 *         current   - the `to` of the page this is rendered on.
 *         className - spacing from the caller.
 * Output: <nav>, or null when `pages` is empty.
 */
export default function ProjectSubNav({ name, pages, current, className = '' }) {
  if (!pages?.length) return null
  return (
    <nav aria-label={`${name} pages`} className={className}>
      <ul className="flex flex-wrap gap-x-6">
        {pages.map((p) => (
          <li key={p.to}>
            {p.to === current ? (
              <span
                aria-current="page"
                className={`${itemClass} font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-[6px]`}
              >
                {p.label}
              </span>
            ) : (
              <Link
                to={p.to}
                className={`${itemClass} rounded-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
              >
                {p.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
