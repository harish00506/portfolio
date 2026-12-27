/**
 * Why: the article on /rekhon/docs needs two visuals and only two. A worked sum, which explains
 *      the app's central idea better than a screenshot of that sum ever did, and one real diagram.
 *      The phone screenshots that used to live here were removed: shrunk into a text column they
 *      read as grey noise, and they pushed the page to 14,000px.
 * What: `WorkedSum` renders a subtraction a reader can follow line by line. `ArticleFigure`
 *       renders the one diagram.
 * Result: visuals that carry meaning at any size, and a page that is mostly words again.
 * Changelog:
 *   2026-10-24 - Created to frame app screenshots.
 *   2026-10-24 - Screenshots dropped; replaced by WorkedSum, and the figure frame simplified.
 *   2026-10-31 - Taste-skill restyle: no outlined boxes or dashed borders; surfaces separate by a
 *                tone step, outcomes use drawn check/cross icons instead of text glyphs, and the
 *                data table stacks into labelled rows on a phone instead of scrolling sideways.
 *   2026-10-31 - Scroll motion: the sum fills in line by line and lands its total last, and the
 *                guardrail plays out step by step before its two outcomes appear. Both are the
 *                page's argument ("it shows its working") performed, not decoration.
 *   2026-11-29 - Scroll reveals removed: the sum and the flow render complete.
 *   2026-12-27 - Figures survive 200% text: the table and the flow stack by their own width in rem
 *                (container queries), not by screen width, and the sum wraps an amount under its
 *                label instead of clipping it. A minus stays with its amount. The map keeps a
 *                readable size on a phone and scrolls sideways. 12px corners, no row hairlines.
 */
import { ArrowDown, ArrowRight, Check, X } from 'lucide-react'

/**
 * A small subtraction, rendered as a table.
 *
 * Why:  the app's whole argument is "here is the number and here is how it was reached". Showing
 *       the arithmetic in HTML makes that argument at any screen size and costs no image weight.
 * The rows are flex boxes so that at large text an amount drops below its label instead of being cut
 * off. `display: flex` can strip a table's semantics, so the roles are stated.
 * Input:  sum - { caption, rows: [label, value][], total: [label, value] }.
 * Output: a <figure>, or null when no sum was supplied.
 */
export function WorkedSum({ sum }) {
  if (!sum) return null
  const [totalLabel, totalValue] = sum.total

  return (
    <figure className="mt-8">
      <div className="max-w-[30rem] rounded-lg bg-secondary py-1.5">
        <table role="table" className="block text-left">
          <tbody role="rowgroup" className="block">
            {sum.rows.map(([label, value], i) => (
              <tr key={label} role="row" className="flex flex-wrap items-baseline justify-between gap-x-4 px-5 py-2.5">
                <th scope="row" role="rowheader" className="min-w-0 flex-[1_1_7rem] font-normal text-muted-foreground">
                  {label}
                </th>
                <td role="cell" className="ml-auto whitespace-nowrap text-right tabular-nums text-foreground">
                  {value}
                </td>
              </tr>
            ))}
            {/* The one rule on the page that is arithmetic: the line above a total. */}
            <tr role="row" className="flex flex-wrap items-baseline justify-between gap-x-4 border-t-2 border-foreground px-5 py-3.5">
              <th scope="row" role="rowheader" className="min-w-0 flex-[1_1_7rem] font-semibold text-foreground">
                {totalLabel}
              </th>
              <td role="cell" className="ml-auto whitespace-nowrap text-right text-lg font-semibold tabular-nums text-primary">
                {totalValue}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      {sum.caption && (
        <figcaption className="mt-4 max-w-[62ch] leading-relaxed text-muted-foreground">
          {sum.caption}
        </figcaption>
      )}
    </figure>
  )
}

/**
 * A small table.
 *
 * Why:  three of the article's sections were walls of prose. Each one had a short, concrete set of
 *       facts buried in a sentence — the advisor's checks, what does and does not leave the phone —
 *       and a table shows those faster than a paragraph does, at any width.
 * Input:  table - { head: string[], rows: string[][], caption? }. The first column is the row
 *         header; later columns are data.
 * Output: a <figure>, or null when no table was supplied.
 */
export function DataTable({ table }) {
  if (!table) return null

  return (
    <figure className="mt-8">
      {/* When the table has under 36rem each row stacks into a block and every cell carries its
          column name (data-label), so three columns of real text read top to bottom instead of
          running past the edge. Measured in rem on the box, so 200% text stacks it too. */}
      <div className="rounded-lg bg-secondary py-1.5 [container-type:inline-size]">
        <table role="table" className="w-full text-left text-sm">
          <thead role="rowgroup" className="[@container(max-width:36rem)]:sr-only">
            <tr role="row" className="border-b-2 border-foreground">
              {table.head.map((h) => (
                <th
                  key={h}
                  scope="col"
                  role="columnheader"
                  className="px-5 py-3 text-sm font-semibold text-foreground"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {table.rows.map((row, r) => (
              <tr
                key={row[0]}
                role="row"
                className="[@container(max-width:36rem)]:block [@container(max-width:36rem)]:py-3"
              >
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th
                      key={i}
                      scope="row"
                      role="rowheader"
                      className="px-5 py-3 font-semibold text-foreground [@container(max-width:36rem)]:block [@container(max-width:36rem)]:py-1 [@container(max-width:36rem)]:text-base"
                    >
                      {cell}
                    </th>
                  ) : (
                    <td
                      key={i}
                      role="cell"
                      data-label={table.head[i]}
                      className="px-5 py-3 leading-relaxed text-foreground [@container(max-width:36rem)]:block [@container(max-width:36rem)]:py-1 [@container(max-width:36rem)]:before:block [@container(max-width:36rem)]:before:font-semibold [@container(max-width:36rem)]:before:text-muted-foreground [@container(max-width:36rem)]:before:content-[attr(data-label)]"
                    >
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.caption && (
        <figcaption className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
          {table.caption}
        </figcaption>
      )}
    </figure>
  )
}

/**
 * A left-to-right pipeline with one branch at the end.
 *
 * Why:  the guardrail is the project's central idea and it is a sequence, which prose makes a
 *       reader hold in their head and a picture does not.
 * What: built from HTML rather than SVG on purpose — it reflows to a column on a phone, the text
 *       stays selectable and searchable, and it takes the theme's colours in both modes instead of
 *       carrying its own.
 *       It runs left to right only when the figure has 48rem to spend; at 640px four columns gave each
 *       step two words a line. Its padding stops growing on a narrow screen, so large text on a
 *       phone keeps words and figures whole.
 * Input:  flow - { steps: [{ label, detail }], outcomes: [{ label, detail, tone }], caption? }
 *         where tone is 'pass' or 'fail'.
 * Output: a <figure>, or null when no flow was supplied.
 */
export function FlowDiagram({ flow }) {
  if (!flow) return null

  return (
    <figure className="mt-8">
      <div className="rounded-lg bg-secondary p-[min(1.25rem,6vw)] [container-type:inline-size] sm:p-6">
        <ol className="flex flex-col gap-2 [@container(min-width:48rem)]:flex-row [@container(min-width:48rem)]:gap-0">
          {flow.steps.map((step, i) => (
            <li
              key={step.label}
              className="flex flex-1 flex-col [@container(min-width:48rem)]:flex-row"
            >
              <div className="flex-1 rounded-md bg-background px-[min(1rem,4vw)] py-3 [overflow-wrap:anywhere]">
                <p className="font-semibold leading-snug text-foreground">{step.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
              </div>
              {i < flow.steps.length - 1 && (
                <span
                  aria-hidden
                  className="flex-none self-center px-2 py-1 text-muted-foreground"
                >
                  <ArrowDown size={18} className="[@container(min-width:48rem)]:hidden" />
                  <ArrowRight size={18} className="hidden [@container(min-width:48rem)]:block" />
                </span>
              )}
            </li>
          ))}
        </ol>

        <ArrowDown aria-hidden size={18} className="mx-auto mt-4 text-muted-foreground" />

        <ul className="mt-4 grid grid-cols-1 gap-3 [@container(min-width:36rem)]:grid-cols-2">
          {flow.outcomes.map((o, i) => (
            <li
              key={o.label}
              // Pass is the solid surface; fail is the red field, so the branch reads by
              // colour and by icon, never by colour alone.
              className={`rounded-md px-[min(1rem,4vw)] py-3 [overflow-wrap:anywhere] ${
                o.tone === 'pass' ? 'bg-background text-foreground' : 'bg-destructive text-destructive-foreground'
              }`}
            >
              <p className="flex items-center gap-2 font-semibold leading-snug">
                {o.tone === 'pass' ? (
                  <Check aria-hidden size={18} strokeWidth={2.5} className="flex-none text-primary" />
                ) : (
                  <X aria-hidden size={18} strokeWidth={2.5} className="flex-none" />
                )}
                {o.label}
              </p>
              <p className={`mt-1 text-sm leading-relaxed ${o.tone === 'pass' ? 'text-muted-foreground' : ''}`}>
                {o.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
      {flow.caption && (
        <figcaption className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
          {flow.caption}
        </figcaption>
      )}
    </figure>
  )
}

/**
 * The one diagram on the page.
 *
 * Why:  the navigation map is the only picture that earns its place — it shows a shape words
 *       cannot, and it is generated from the code rather than drawn.
 * Input:  figure - { src, alt, caption, width?, height? }. The two sizes are the drawing's own and hold
 *         its space before it loads.
 * Output: a <figure>, or null when no figure was supplied.
 *
 * Fitted to a 320px screen the map's labels came out under 4px tall, so below `sm` it keeps 44rem and
 * the plate scrolls sideways.
 *
 * The map is drawn on white, so its panel is the secondary tone step rather than a raw hex: light
 * in the light theme, and a framed plate around the white drawing in the dark one.
 */
export default function ArticleFigure({ figure }) {
  if (!figure) return null

  return (
    <figure className="mt-10">
      <div className="overflow-x-auto rounded-lg bg-secondary p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-5">
        <img
          src={figure.src}
          alt={figure.alt}
          width={figure.width}
          height={figure.height}
          loading="lazy"
          decoding="async"
          className="h-auto w-[44rem] max-w-none sm:w-full"
        />
      </div>
      <figcaption className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
        {figure.caption}
      </figcaption>
    </figure>
  )
}
