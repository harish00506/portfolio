/**
 * Why: Pictures of a working product persuade faster than a paragraph about one, but phone screens
 *      shrunk into a column are unreadable (CLAUDE.md §10), so each has to open at full size.
 * What: A sideways-scrolling strip of screens, and a dialog that shows one large with its caption.
 * Result: Swipe, scroll, the two arrow buttons or Tab all move the strip. In the dialog, the arrow keys
 *         and buttons step through, and closing returns focus to the picture that opened it. The strip is
 *         plain prerendered HTML, so it works before and without JavaScript.
 * Changelog: 2026-12-26 - Created.
 *            2026-12-27 - Quick presses each count, the arrows dim at the ends of the strip, and the dialog
 *                         keeps its size and its buttons in place from one screen to the next.
 */
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ColourWorld } from '../lib/colourWorld.js'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'

/**
 * The previous / next pair, used by both the strip and the dialog.
 * Input:  onStep - (direction: -1 | 1) => void. what - noun for the labels, e.g. "screen".
 *         atStart, atEnd - nothing further that way; leave both out where stepping wraps round.
 * Output: two icon buttons, 44 px each.
 */
function StepButtons({ onStep, what, atStart = false, atEnd = false }) {
  // aria-disabled, not disabled: a disabled button drops keyboard focus on the press that reaches the end.
  const look =
    'h-11 w-11 aria-disabled:cursor-default aria-disabled:opacity-50 aria-disabled:hover:border-input aria-disabled:hover:text-foreground'
  return (
    <div className="flex gap-2">
      <Button variant="outline" size="icon" className={look} aria-label={`Previous ${what}`} aria-disabled={atStart} onClick={() => onStep(-1)}>
        <ChevronLeft />
      </Button>
      <Button variant="outline" size="icon" className={look} aria-label={`Next ${what}`} aria-disabled={atEnd} onClick={() => onStep(1)}>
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
        aria-label={`Enlarge: ${item.title}`}
        className="group block w-full rounded-lg text-left transition-transform duration-150 ease-out motion-safe:active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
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
  const headingToRef = useRef(null) // where the strip is scrolling to; null once it rests
  const restTimerRef = useRef(0)
  const [ends, setEnds] = useState({ atStart: true, atEnd: false })
  const [open, setOpen] = useState(false)
  const [{ index, fade }, setView] = useState({ index: 0, fade: false })
  const current = items[index]

  useEffect(() => () => clearTimeout(restTimerRef.current), [])

  /**
   * Scrolls the strip by one item. It counts from where the strip is heading, not from where it is:
   * measured mid-scroll, a second quick press would land on the item the first was already going to.
   */
  function scrollStrip(direction) {
    const strip = stripRef.current
    const step = strip.children[1].offsetLeft - strip.children[0].offsetLeft
    const last = strip.scrollWidth - strip.clientWidth
    const item = Math.round((headingToRef.current ?? strip.scrollLeft) / step) + direction
    headingToRef.current = Math.min(Math.max(item * step, 0), last)
    strip.scrollTo({ left: headingToRef.current })
  }

  /** Dims the arrow that has nowhere left to go, and forgets the target when the strip comes to rest. */
  function onStripScroll({ currentTarget: strip }) {
    const atStart = strip.scrollLeft < 2
    const atEnd = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 2
    setEnds((was) => (was.atStart === atStart && was.atEnd === atEnd ? was : { atStart, atEnd }))
    // A timer, because Safari only recently gained the `scrollend` event.
    clearTimeout(restTimerRef.current)
    restTimerRef.current = setTimeout(() => { headingToRef.current = null }, 120)
  }

  /** Moves the dialog to the neighbouring screen, wrapping at both ends. */
  const stepDialog = (direction, withFade) =>
    setView((view) => ({ index: (view.index + direction + items.length) % items.length, fade: withFade }))

  /** Arrow keys step through the open dialog. No fade: with a key held down it only flickers. */
  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return // Alt+Left is the browser's Back
    if (event.key === 'ArrowLeft') stepDialog(-1, false)
    if (event.key === 'ArrowRight') stepDialog(1, false)
  }

  return (
    <div className="showcase">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <p className="max-w-[60ch] text-lg leading-relaxed text-foreground">{intro}</p>
        <StepButtons onStep={scrollStrip} what="screens" {...ends} />
      </div>

      <ul ref={stripRef} onScroll={onStripScroll} className="showcase-strip -mx-5 mt-4 flex snap-x scroll-px-5 gap-5 overflow-x-auto px-5 py-8 sm:-mx-8 sm:scroll-px-8 sm:gap-7 sm:px-8">
        {items.map((item, i) => (
          <ShowcaseItem
            key={item.src}
            item={item}
            onOpen={(event) => {
              openerRef.current = event.currentTarget
              setView({ index: i, fade: false })
              setOpen(true)
            }}
          />
        ))}
      </ul>

      <Link
        to={link.to}
        className="mt-4 text-link"
      >
        {link.label}
      </Link>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          onKeyDown={onKeyDown}
          // Radix returns focus to a DialogTrigger; eight buttons share this dialog, so it has none.
          onCloseAutoFocus={() => openerRef.current?.focus()}
          className={`${ColourWorld.className(showcase.world)} roomy-close text-foreground shadow-none motion-reduce:data-[state=open]:zoom-in-100 motion-reduce:data-[state=closed]:zoom-out-100 max-h-[94dvh] max-w-[min(94vw,52rem)] overflow-y-auto rounded-lg border-0 sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-8`}
        >
          <img
            key={current.src}
            src={current.src}
            alt={current.caption}
            width={current.width}
            height={current.height}
            // A set height, so the box is right before the picture arrives. The 17rem is the padding, caption
            // and buttons below it (4rem of padding when side by side), so a short screen needs no scrolling.
            className={`${fade ? 'media-swap ' : ''}mx-auto h-[clamp(12rem,94dvh-17rem,58dvh)] w-auto max-w-full rounded-md bg-secondary object-contain sm:h-[min(94dvh-4rem,80dvh,1000px)]`}
          />
          <div className="flex flex-col gap-3 sm:justify-end">
            {/* Announced on change, so stepping through is not silent to a screen reader. */}
            <div aria-live="polite" className="space-y-2">
              <DialogTitle className="display text-2xl font-bold leading-tight">{current.title}</DialogTitle>
              <div className="grid text-base leading-relaxed">
                <DialogDescription className="col-start-1 row-start-1 text-base leading-relaxed text-foreground">
                  {current.caption}
                </DialogDescription>
                {/* On a phone the buttons sit under the caption. Every caption shares its cell, unseen, so the
                    longest sets the height and the buttons do not move under a thumb tapping through. */}
                {items.map((item) => (
                  <p key={item.src} aria-hidden="true" className="invisible col-start-1 row-start-1 sm:hidden">
                    {item.caption}
                  </p>
                ))}
              </div>
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
              <StepButtons onStep={(direction) => stepDialog(direction, true)} what="screen" />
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
