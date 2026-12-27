/**
 * Why: A recruiter scans a case study for a handful of facts (role, team, timeline, commits, stack)
 *      before reading the story. Design case studies put those facts in one block under the title.
 * What: The details block at the top of a project page.
 * Result: Label and value rows for whichever verified facts the project has, plus its responsibilities.
 *         A fact that was never verified is simply absent from the data, so it never renders.
 * Changelog: 2026-09-12 - Created for the Switchboard case-study layout.
 *            2026-12-27 - Values sit beside their labels, on the chapters' text column, instead of
 *            right-aligned across a gap the removed dotted leaders used to fill. Rows wrap at large text.
 */

// Rows appear in this order; each renders only when the project supplies that key.
const FACT_ROWS = [
  ['role', 'Role'],
  ['team', 'Team'],
  ['timeline', 'Timeline'],
  ['commits', 'Commits'],
]

/**
 * Project facts block.
 *
 * Input:  details - { role?, team?, timeline?, commits?: string, responsibilities?: string[] };
 *         stack   - string[] of technology names (the project's tags).
 * Output: <section>, or null when there is nothing to show.
 */
export default function ProjectDetails({ details = {}, stack = [] }) {
  const rows = FACT_ROWS.filter(([key]) => details[key]).map(([key, label]) => ({
    label,
    value: details[key],
  }))
  if (stack.length) rows.push({ label: 'Stack', value: stack.join(', ') })
  const responsibilities = details.responsibilities ?? []

  if (!rows.length && !responsibilities.length) return null

  // 15rem is the chapter grid's label column plus its gap, so the values line up with the story below.
  // Beside a responsibilities list there is only room for that from `lg` up.
  const split = responsibilities.length > 0
  const labelWidth = split ? 'lg:w-[15rem]' : 'md:w-[15rem]'

  return (
    <section
      aria-label="Project details"
      className={`grid grid-cols-1 gap-10 md:gap-14 ${split ? 'md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]' : ''}`}
    >
      <dl className="space-y-3">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex flex-wrap items-baseline">
            <dt className={`w-[6.5rem] flex-none text-sm font-medium text-muted-foreground ${labelWidth}`}>
              {label}
            </dt>
            <dd className="min-w-[8rem] flex-1 text-sm font-medium leading-snug text-foreground">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      {split && (
        <div>
          <h2 className="text-sm font-medium text-muted-foreground">
            Responsibilities
          </h2>
          <ul className="mt-4 space-y-2.5">
            {responsibilities.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 flex-none bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
