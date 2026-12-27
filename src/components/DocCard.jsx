import { Fragment } from 'react'
import { Download, Minus, Plus } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

/**
 * Why: /rekhon/docs and /rekhon/design both repeat one unit many times. Written inline it would
 *      be a dozen copies of the same markup and the first thing to drift when a label changes.
 * What: one document's card.
 * Result: every document on the page has an identical shape, so a reader who has read one card
 *         knows where to look in the next.
 * Changelog:
 *   2026-10-24 - Created.
 *   2026-10-24 - The four lines moved behind a disclosure. Eleven cards showing four lines each
 *                came to 1,488 words, half the page, and buried the article above them. The first
 *                line now shows and the rest open on request.
 *   2026-10-31 - Taste-skill restyle: a filled surface with no outline, no file icon in the meta
 *                line, labels in full ink, and the note on a tone step instead of a left rule.
 *   2026-10-31 - Lifts 4px on hover, so the card answers the pointer before the button does.
 *
 * The disclosure is a native <details>, not a scripted accordion: it is keyboard accessible for
 * free, and it still opens when JavaScript has not loaded — which matters on a site whose
 * prerendered pages are meant to stand on their own.
 *
 * Input:  doc  - { slug, title, href, pages, size, source, what, why, like, inside, note? }
 *         form - { label, hint }[] in render order. Labels map to fields by position, so the
 *                array order is the render order.
 * Output: a card element.
 *   2026-11-29 - Meta line joined with commas instead of middle dots.
 *   2026-12-27 - The disclosure shows a plus or minus, so it no longer reads as a link, and is 44px
 *                tall. It and the download name their document to a screen reader. File paths break
 *                at a slash or underscore. The hover lift is for a mouse, with motion allowed.
 */
export default function DocCard({ doc, form }) {
  // form[0] is always "What it is", which stays visible; the rest open on request.
  const hidden = [doc.why, doc.like, doc.inside]

  return (
    <Card className="reveal flex h-full flex-col border-0 rounded-lg bg-secondary p-6 motion-safe:transition-[translate] motion-safe:duration-200 motion-safe:ease-out motion-safe:[@media(hover:hover)_and_(pointer:fine)]:hover:[translate:0_-4px] sm:p-7">
      <div>
        <h3 className="display text-balance text-xl font-bold leading-tight text-foreground">
          {doc.title}
        </h3>
        <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-muted-foreground">
          PDF, {doc.pages} {doc.pages === 1 ? 'page' : 'pages'}, {doc.size}
        </p>
      </div>

      <p className="mt-4 max-w-[60ch] leading-relaxed text-foreground">{doc.what}</p>

      <details className="group mt-2">
        <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-sm text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-[5px] transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
          <Plus aria-hidden size={16} strokeWidth={2.5} className="flex-none text-primary group-open:hidden" />
          <Minus aria-hidden size={16} strokeWidth={2.5} className="hidden flex-none text-primary group-open:block" />
          <span className="group-open:hidden">Why I wrote it, and what is inside</span>
          <span className="hidden group-open:inline">Close</span>
          {/* Every card says the same words, so each control also names its document. */}
          <span className="sr-only">: {doc.title}</span>
        </summary>
        <dl className="mt-2 space-y-4">
          {form.slice(1).map((field, i) => (
            <div key={field.label}>
              <dt className="font-semibold text-foreground">
                {field.label}
              </dt>
              <dd className="mt-1 max-w-[60ch] leading-relaxed text-foreground">
                {hidden[i]}
              </dd>
            </div>
          ))}
        </dl>
        {doc.note && (
          <p className="mt-4 max-w-[60ch] rounded-md bg-background p-4 text-sm leading-relaxed text-muted-foreground">
            {doc.note}
          </p>
        )}
      </details>

      {/* mt-auto pins the download to the bottom so cards in one row line their buttons up. */}
      <div className="mt-auto pt-6">
        <Button variant="outline" className="h-auto min-h-11 max-w-full whitespace-normal" asChild>
          {/* `download` asks the browser to save rather than open a 10 MB file in a tab. */}
          <a href={doc.href} download>
            <Download />
            <span>
              Download the PDF
              <span className="sr-only">: {doc.title}, {doc.size}</span>
            </span>
          </a>
        </Button>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          In the repo: <span className="[overflow-wrap:anywhere]">
            {/* <wbr> lets a long path wrap at its own joints and leaves no trace when copied. */}
            {doc.source.match(/[^/_]+[/_]?/g).map((part, i) => (
              <Fragment key={i}>{i > 0 && <wbr />}{part}</Fragment>
            ))}
          </span>
        </p>
      </div>
    </Card>
  )
}
