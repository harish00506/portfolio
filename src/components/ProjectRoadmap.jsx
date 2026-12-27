/**
 * Why: A case study is written in the past tense, so a reader cannot tell whether the project is
 *      finished, abandoned or still moving. This section answers that in the one way worth
 *      trusting: lanes that separate what shipped from what is only designed, each item naming the
 *      decision record behind it.
 * What: The "Where it stands" section on a project page, rendered from `project.roadmap`.
 * Result: Four or five short lanes, every planned or blocked item visibly labelled as such, and an
 *         as-of date so a stale roadmap looks stale instead of looking current.
 * Changelog: 2026-10-11 - Created for the Rekhon case study.
 *            2026-11-29 - Removed the "Where it stands" eyebrow above the heading.
 *            2026-11-29 - Heading text and id exported as roadmapHeading for the case-study contents list.
 *            2026-12-27 - A shipped item's version sits tight under its own title (it was as close to the
 *            next one), lane titles outrank their items, `code` in a title is
 *            set as code, and a linked title has an underline that can be seen.
 */

// The section's heading and its id, exported so a page's "On this page" list links here with the
// same words the heading shows.
export const roadmapHeading = { id: 'roadmap-title', label: 'Roadmap' }

const LANE_STYLE = {
  shipped: { dot: 'bg-primary', label: 'text-foreground' },
  current: { dot: 'bg-brand-accent', label: 'text-foreground' },
  open: { dot: 'bg-brand-accent/60', label: 'text-foreground' },
  designed: { dot: 'border border-muted-foreground bg-transparent', label: 'text-muted-foreground' },
  blocked: { dot: 'border border-primary bg-transparent', label: 'text-muted-foreground' },
}

/**
 * A roadmap title with its `backticked` names set as code. The titles are written like commit subjects,
 * and the raw backticks used to show on the page.
 *
 * Input:  text - string. Output: an array of strings and <code> elements.
 */
function withCode(text) {
  // Splitting on a capturing group puts the backticked parts at the odd positions.
  return text.split(/`([^`]+)`/).map((part, i) => (i % 2 ? <code key={i} className="font-mono text-[0.9em]">{part}</code> : part))
}

/**
 * One lane of the roadmap.
 *
 * Input:  lane - { id, label, items: { title, detail?, ref?, href? }[] }.
 * Output: <section> for the lane, or null when it holds no items.
 */
function Lane({ lane }) {
  const { id, label, items = [] } = lane
  if (!items.length) return null
  const style = LANE_STYLE[id] ?? LANE_STYLE.shipped
  const compact = id === 'shipped'

  return (
    <section aria-labelledby={`lane-${id}`} className="min-w-0">
      <h3
        id={`lane-${id}`}
        className="flex items-baseline gap-2.5 text-base font-semibold text-foreground"
      >
        <span aria-hidden className={`h-2 w-2 flex-none -translate-y-px rounded-full ${style.dot}`} />
        <span>
          {label}{' '}
          <span className="ml-1 text-sm font-medium tabular-nums text-muted-foreground">{items.length}</span>
        </span>
      </h3>

      <ul className={`mt-4 ${compact ? 'space-y-3.5' : 'space-y-4'}`}>
        {items.map((item) => (
          <li key={item.title} className={`min-w-0 text-sm ${compact ? 'leading-snug' : 'leading-relaxed'}`}>
            <p className={`font-medium ${style.label}`}>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-sm py-1 underline decoration-primary/60 decoration-1 underline-offset-[3px] transition-colors hover:text-primary hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {withCode(item.title)}
                </a>
              ) : (
                withCode(item.title)
              )}
            </p>
            {item.detail && (
              <p className="mt-1 max-w-[62ch] text-muted-foreground">{item.detail}</p>
            )}
            {item.ref && (
              <p className={`text-muted-foreground ${compact ? '' : 'mt-1 font-medium'}`}>
                {item.ref}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

/**
 * Project roadmap.
 *
 * Input:  roadmap - { version?, asOf?, source?, lanes: Lane[] }.
 * Output: <section>, or null when there is no roadmap or it has no lanes.
 */
export default function ProjectRoadmap({ roadmap }) {
  if (!roadmap?.lanes?.length) return null
  const { version, asOf, source, lanes } = roadmap

  const shipped = lanes.filter((l) => l.id === 'shipped')
  const rest = lanes.filter((l) => l.id !== 'shipped')

  return (
    <section
      aria-labelledby={roadmapHeading.id}
      className="rounded-lg bg-secondary p-[min(1.5rem,7vw)] sm:p-10"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <div className="min-w-0">
          <h2
            id={roadmapHeading.id}
            className="display text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl"
          >
            {roadmapHeading.label}
          </h2>
        </div>
        {(version || asOf) && (
          <dl className="text-sm font-medium text-muted-foreground">
            {version && (
              <div className="flex gap-2">
                <dt>Version</dt>
                <dd className="text-foreground">{version}</dd>
              </div>
            )}
            {asOf && (
              <div className="mt-1 flex gap-2">
                <dt>As of</dt>
                <dd className="text-foreground">
                  <time dateTime={asOf}>{asOf}</time>
                </dd>
              </div>
            )}
          </dl>
        )}
      </div>

      <div className="mt-9 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
        <div className="space-y-10">{shipped.map((lane) => <Lane key={lane.id} lane={lane} />)}</div>
        <div className="space-y-10">{rest.map((lane) => <Lane key={lane.id} lane={lane} />)}</div>
      </div>

      {source && (
        <p className="mt-10 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
          Read from {source}. Items that are designed, open or blocked are labelled as such and are
          not claimed as shipped.
        </p>
      )}
    </section>
  )
}
