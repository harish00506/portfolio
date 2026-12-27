/**
 * Why: Rekhon's pages are green and the rest of the site is carmine. Colour that simply flips between
 *      two pages reads as a mistake; colour that spreads from the thing you clicked reads as going
 *      somewhere, because people link an effect to its cause when both share a place and a moment.
 * What: `ColourWorld` puts a page's colour world on <html>, and works out which transition a page change
 *       needs and the point it grows from.
 * Result: Entering a world opens a circle at the click, leaving closes one there, and moving within a
 *         world stays an ordinary page change. The look is in motion.css, the colours in index.css.
 * Changelog: 2026-12-26 - Created.
 *            2026-12-27 - matchBrowserBar() split out of apply(), so the theme switch can use it too.
 */

const PREFIX = 'world-'

export class ColourWorld {
  /** Input: win - the window (injected so tests can pass a fake). */
  constructor(win) {
    this.win = win
    this.lastClick = null
    this.entrance = null
  }

  /**
   * The class name for a world, used on <html>, a card or a section.
   * Input: world - string or null/undefined. Output: string ('' for the site's own colours).
   */
  static className(world) {
    return world ? `${PREFIX}${world}` : ''
  }

  /**
   * Which transition a page change needs.
   * Input: from, to - world names or null. Output: 'page', 'world-enter' or 'world-leave'.
   */
  static kind(from, to) {
    if (from === to) return 'page'
    return to ? 'world-enter' : 'world-leave'
  }

  /**
   * Puts a world's colours on the page and matches the browser's own bar to them.
   * Input: world - string or null. Output: none.
   */
  apply(world) {
    const { document: doc } = this.win
    const root = doc.documentElement
    const stale = [...root.classList].filter((name) => name.startsWith(PREFIX))
    root.classList.remove(...stale)
    if (world) root.classList.add(ColourWorld.className(world))
    this.matchBrowserBar()
  }

  /**
   * Gives the browser's own bar the page's current background. Also needed when the theme is switched by
   * hand, which the media-query versions in index.html cannot see.
   * Input: none. Output: none; updates every theme-color meta tag.
   */
  matchBrowserBar() {
    const { document: doc } = this.win
    const colour = this.win.getComputedStyle(doc.body).backgroundColor
    doc.querySelectorAll('meta[name="theme-color"]').forEach((meta) => { meta.content = colour })
  }

  /**
   * Remembers where a click landed. A keyboard click reports 0,0, so the focused element stands in.
   * Input: event - a click event. Output: none.
   */
  noteClick(event) {
    if (event.detail > 0) {
      this.lastClick = { x: event.clientX, y: event.clientY }
      return
    }
    const box = event.target.getBoundingClientRect()
    this.lastClick = { x: box.left + box.width / 2, y: box.top + box.height / 2 }
  }

  /**
   * The point a transition grows from, or closes on. Back and Forward have no click on the page, so they
   * use the point the visitor entered at.
   * Input: kind - from `kind()`. isHistory - true for Back and Forward.
   * Output: { x, y } in viewport pixels, always inside the window.
   */
  origin(kind, isHistory) {
    const { innerWidth, innerHeight } = this.win
    const point = (isHistory ? this.entrance : this.lastClick) ?? { x: innerWidth / 2, y: 0 }
    if (kind === 'world-enter') this.entrance = point
    const clamp = (value, max) => Math.min(max, Math.max(0, value))
    return { x: clamp(point.x, innerWidth), y: clamp(point.y, innerHeight) }
  }
}
