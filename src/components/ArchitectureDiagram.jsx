/**
 * Why: Engineering projects rarely have the full-width visuals a design case study relies on, but the
 *      way a request moves through a system is what a reader needs to see to understand it.
 * What: The architecture flow on a project page.
 * Result: An ordered chain read from top to bottom at every width: the step and what
 *         happens in it, joined by one line, with the data stores beneath. It is plain HTML rather
 *         than SVG, so it reads in order for screen readers and takes its colours from the tokens.
 * Changelog: 2026-09-12 - Created for the Switchboard case-study layout.
 *            2026-11-29 - Dropped the step numbers (the arrows and the <ol> already carry the
 *            order) and the "How it works" label beside the title.
 *            2026-12-26 - One row per step instead of seven narrow boxes in a line: file names broke
 *            mid-word there and nothing said what a step does. Steps can now carry a `does` sentence.
 *            2026-12-26 - File names removed: most readers do not need them, and some repos are private.
 *            2026-12-27 - role="list", because Safari drops list semantics from an unstyled <ol> and the
 *            order is the content. Less padding on phones, where the text column was 164px wide.
 */
import { ChevronDown } from 'lucide-react'

/**
 * One step: its marker on the connecting line, then its name and sentence.
 *
 * Input:  step - { label, does? }; isLast - true when nothing follows, so no line is drawn.
 * Output: <li>.
 */
function FlowStep({ step: { label, does }, isLast }) {
  return (
    <li className={`relative pl-9 ${isLast ? '' : 'pb-8'}`}>
      <span aria-hidden className="absolute left-0.5 top-1.5 size-3 rounded-full bg-primary" />
      {!isLast && (
        <span aria-hidden className="absolute bottom-0 left-0 top-6 flex w-4 flex-col items-center text-muted-foreground">
          <span className="w-0.5 flex-1 bg-border" />
          <ChevronDown size={16} className="-mt-2.5 flex-none" />
        </span>
      )}
      <div className="grid grid-cols-1 gap-1 break-words lg:grid-cols-[11rem_minmax(0,1fr)] lg:items-baseline lg:gap-6">
        <p className="font-semibold leading-snug text-foreground">{label}</p>
        {does && <p className="max-w-[68ch] leading-relaxed text-foreground">{does}</p>}
      </div>
    </li>
  )
}

/**
 * Architecture flow figure.
 *
 * Input:  diagram - { title: string, steps: { label: string, does?: string }[], stores?: string[] }.
 *         `does` is one plain sentence.
 * Output: <figure>.
 */
export default function ArchitectureDiagram({ diagram }) {
  const { title, steps = [], stores = [] } = diagram

  return (
    <figure className="reveal rounded-lg bg-secondary p-3 sm:p-8">
      <figcaption className="display text-balance px-2 pt-2 text-xl font-bold text-foreground sm:p-0 sm:text-2xl">{title}</figcaption>

      <ol role="list" className="mt-5 rounded-md bg-card p-4 sm:mt-6 sm:p-7">
        {steps.map((step, i) => (
          <FlowStep key={step.label} step={step} isLast={i === steps.length - 1} />
        ))}
      </ol>

      {stores.length > 0 && (
        <p className="mt-4 flex flex-wrap items-center gap-2 px-2 pb-2 text-sm font-medium text-muted-foreground sm:mt-6 sm:p-0">
          <span className="mr-1">Data is kept in</span>
          {stores.map((store) => (
            <span key={store} className="rounded-sm bg-background px-2 py-0.5 text-foreground">
              {store}
            </span>
          ))}
        </p>
      )}
    </figure>
  )
}
