/**
 * Why: Engineering projects rarely have the full-width visuals a design case study relies on, but the
 *      way a request moves through a system is exactly what a technical reader wants to see. Each step
 *      names the source that handles it, so the picture doubles as evidence.
 * What: The architecture flow on a project page.
 * Result: An ordered chain read from top to bottom at every width: the step, what happens in it, and
 *         the source behind it, joined by one line, with the data stores beneath. It is plain HTML
 *         rather than SVG, so it reads in order for screen readers and takes its colours from the tokens.
 * Changelog: 2026-09-12 - Created for the Switchboard case-study layout.
 *            2026-11-29 - Dropped the step numbers (the arrows and the <ol> already carry the
 *            order) and the "How it works" label beside the title.
 *            2026-12-26 - One row per step instead of seven narrow boxes in a line: file names broke
 *            mid-word there and nothing said what a step does. Steps can now carry a `does` sentence.
 */
import { Fragment } from 'react'
import { ChevronDown } from 'lucide-react'

/**
 * A source path that may only wrap after a slash or an underscore, so a file name is never cut mid-word.
 *
 * Input:  path - string, e.g. "services/vector.service.js".
 * Output: the same text with <wbr> break points.
 */
function BreakablePath({ path }) {
  return path.split(/(?<=[/_])/).map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <wbr />}
      {part}
    </Fragment>
  ))
}

/**
 * One step: its marker on the connecting line, then name, sentence and source.
 *
 * Input:  step - { label, does?, detail? }; isLast - true when nothing follows, so no line is drawn.
 * Output: <li>.
 */
function FlowStep({ step: { label, does, detail }, isLast }) {
  return (
    <li className={`relative pl-9 ${isLast ? '' : 'pb-8'}`}>
      <span aria-hidden className="absolute left-0.5 top-1.5 size-3 rounded-full bg-primary" />
      {!isLast && (
        <span aria-hidden className="absolute bottom-0 left-0 top-6 flex w-4 flex-col items-center text-muted-foreground">
          <span className="w-0.5 flex-1 bg-border" />
          <ChevronDown size={16} className="-mt-2.5 flex-none" />
        </span>
      )}
      <div
        className={`grid gap-1 lg:items-baseline lg:gap-6 ${
          does ? 'lg:grid-cols-[10rem_minmax(0,1fr)_15.5rem]' : 'lg:grid-cols-[10rem_minmax(0,1fr)]'
        }`}
      >
        <p className="font-semibold leading-snug text-foreground">{label}</p>
        {does && <p className="max-w-[68ch] leading-relaxed text-foreground">{does}</p>}
        {detail && (
          <p className="text-sm leading-relaxed text-muted-foreground">
            <BreakablePath path={detail} />
          </p>
        )}
      </div>
    </li>
  )
}

/**
 * Architecture flow figure.
 *
 * Input:  diagram - { title: string, steps: { label: string, does?: string, detail?: string }[],
 *         stores?: string[] }. `does` is one plain sentence; `detail` is normally the source path.
 * Output: <figure>.
 */
export default function ArchitectureDiagram({ diagram }) {
  const { title, steps = [], stores = [] } = diagram

  return (
    <figure className="reveal rounded-lg bg-secondary p-5 sm:p-8">
      <figcaption>
        <span className="display block text-xl font-bold text-foreground sm:text-2xl">{title}</span>
        <span className="mt-2 block text-muted-foreground">
          Read from top to bottom. The smaller text is the part of the system that handles each step.
        </span>
      </figcaption>

      <ol className="mt-6 rounded-md bg-card p-5 sm:p-7">
        {steps.map((step, i) => (
          <FlowStep key={step.label} step={step} isLast={i === steps.length - 1} />
        ))}
      </ol>

      {stores.length > 0 && (
        <p className="mt-6 flex flex-wrap items-center gap-2 text-sm font-medium text-muted-foreground">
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
