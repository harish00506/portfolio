/**
 * Why: Pictures of a working product persuade faster than a paragraph about one, but phone screens
 *      shrunk into a column are unreadable (CLAUDE.md §10), so each has to open at full size.
 * What: A sideways-scrolling strip of screens, and a dialog that shows one large with its caption.
 * Result: Swipe, scroll, the two arrow buttons or Tab all move the strip. In the dialog, the arrow keys
 *         and buttons step through, and closing returns focus to the picture that opened it. The strip is
 *         plain prerendered HTML, so it works before and without JavaScript.
 * Changelog: 2026-12-26 - Created.
 */
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'

/**
 * The previous / next pair, used by both the strip and the dialog.
 * Input:  onStep - (direction: -1 | 1) => void. what - noun for the labels, e.g. "screen".
 * Output: two icon buttons, 44 px each.
 */
function StepButtons({ onStep, what }) {
  return (
    <div className="flex gap-2">
      <Button variant="outline" size="icon" className="h-11 w-11" aria-label={`Previous ${what}`} onClick={() => onStep(-1)}>
        <ChevronLeft />
      </Button>
      <Button variant="outline" size="icon" className="h-11 w-11" aria-label={`Next ${what}`} onClick={() => onStep(1)}>
        <ChevronRight />
      </Button>
    </div>
  )
}

/**
 * One screen in the strip.
 * Input:  item - a showcase item. onOpen - click handler; receives the event.
 * Output: <li>.
 */
function ShowcaseItem({ item, onOpen }) {
  return (
    <li className="showcase-item w-[13.5rem] flex-none snap-start sm:w-60">
      <button
        type="button"
        onClick={onOpen}
        data-cursor="Enlarge"
        aria-label={`Enlarge: ${item.title}, ${item.kind.toLowerCase()}`}
        className="group block w-full rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
        <span className="block overflow-hidden rounded-lg bg-secondary">
          <img
            src={item.src}
            alt=""
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
            className="showcase-image aspect-[461/1000] w-full object-cover object-top"
          />
        </span>
        <span className="mt-4 block font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
          {item.title}
        </span>
        <span className="mt-0.5 block text-sm text-muted-foreground">{item.kind}</span>
      </button>
    </li>
  )
}

/**
 * Input:  showcase - { intro, link: { to, label }, items[] }, as exported by src/data/showcase.js.
 * Output: the gallery and its dialog.
 */
export default function MediaShowcase({ showcase }) {
  const { intro, link, items } = showcase
  const stripRef = useRef(null)
  const openerRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const current = items[index]

  /** Scrolls the strip by one item. */
  function scrollStrip(direction) {
    const strip = stripRef.current
    const step = strip.children[1].offsetLeft - strip.children[0].offsetLeft
    strip.scrollBy({ left: direction * step })
  }

  /** Moves the dialog to the neighbouring screen, wrapping at both ends. */
  const stepDialog = (direction) => setIndex((i) => (i + direction + items.length) % items.length)

  /** Arrow keys step through the open dialog. */
  function onKeyDown(event) {
    if (event.key === 'ArrowLeft') stepDialog(-1)
    if (event.key === 'ArrowRight') stepDialog(1)
  }

  return (
    <div className="showcase">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <p className="max-w-[60ch] text-lg leading-relaxed text-foreground">{intro}</p>
        <StepButtons onStep={scrollStrip} what="screens" />
      </div>

      <ul ref={stripRef} className="showcase-strip -mx-5 mt-4 flex snap-x scroll-px-5 gap-5 overflow-x-auto px-5 py-8 sm:-mx-8 sm:scroll-px-8 sm:gap-7 sm:px-8">
        {items.map((item, i) => (
          <ShowcaseItem
            key={item.src}
            item={item}
            onOpen={(event) => {
              openerRef.current = event.currentTarget
              setIndex(i)
              setOpen(true)
            }}
          />
        ))}
      </ul>

      <Link
        to={link.to}
        className="mt-4 inline-flex min-h-11 items-center text-base font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-[6px] transition-colors hover:text-primary"
      >
        {link.label}
      </Link>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          onKeyDown={onKeyDown}
          // Radix returns focus to a DialogTrigger; eight buttons share this dialog, so it has none.
          onCloseAutoFocus={() => openerRef.current?.focus()}
          className="max-h-[94dvh] max-w-[min(94vw,52rem)] overflow-y-auto rounded-lg border-0 sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-8"
        >
          <img
            key={current.src}
            src={current.src}
            alt={current.caption}
            width={current.width}
            height={current.height}
            className="media-swap mx-auto h-auto max-h-[58dvh] w-auto max-w-full rounded-md sm:max-h-[80dvh]"
          />
          <div className="flex flex-col gap-3 sm:justify-end">
            {/* Announced on change, so stepping through is not silent to a screen reader. */}
            <div aria-live="polite" className="space-y-2">
              <DialogTitle className="display text-2xl font-bold leading-tight">{current.title}</DialogTitle>
              <p className="text-sm font-medium text-primary">{current.kind}</p>
              <DialogDescription className="text-base leading-relaxed text-foreground">
                {current.caption}
              </DialogDescription>
            </div>
            <div className="mt-2 flex items-center justify-between gap-4">
              <StepButtons onStep={stepDialog} what="screen" />
              <p className="text-sm text-muted-foreground">
                {index + 1} of {items.length}
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
