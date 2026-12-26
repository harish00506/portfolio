/**
 * Why: Three cursor effects (a light that follows the pointer across a card, main buttons that lean
 *      towards it, and a label saying what a click will do) would otherwise be three sets of listeners.
 * What: `PointerEffects`, one passive listener that drives all three from data attributes:
 *         data-spotlight          sets --mx / --my on the element (index.css draws the light)
 *         data-magnetic           shifts the element a few pixels towards the pointer
 *         data-cursor="<label>"   shows the label beside the pointer
 * Result: Components opt in with an attribute. Mouse only: touch and pen never trigger it, and the
 *         system cursor is always left visible.
 * Changelog: 2026-12-26 - Created.
 */

const MAGNET_STRENGTH = 0.18
const MAGNET_LIMIT = 6
const LABEL_GAP = 18

export class PointerEffects {
  /** Input: doc - the document. label - the element used as the pointer label. */
  constructor(doc, label) {
    this.doc = doc
    this.label = label
    this.magnet = null
    this.offset = { x: 0, y: 0 }
    this.frame = 0
    this.onMove = this.onMove.bind(this)
    this.reset = this.reset.bind(this)
  }

  /**
   * How far a magnetic element moves for a pointer position.
   * Input:  center, point - { x, y } in viewport pixels.
   * Output: { x, y } in pixels, each limited to ±MAGNET_LIMIT so the target never runs away.
   */
  static magnetOffset(center, point) {
    const pull = (distance) =>
      Math.max(-MAGNET_LIMIT, Math.min(MAGNET_LIMIT, distance * MAGNET_STRENGTH))
    return { x: pull(point.x - center.x), y: pull(point.y - center.y) }
  }

  /**
   * Where the label sits: right of the pointer, or left of it when it would leave the window.
   * Input:  point - { x, y }; labelWidth, viewportWidth - pixels.
   * Output: { x, y } in viewport pixels.
   */
  static labelPosition(point, labelWidth, viewportWidth) {
    const fits = point.x + LABEL_GAP + labelWidth <= viewportWidth
    return { x: fits ? point.x + LABEL_GAP : point.x - LABEL_GAP - labelWidth, y: point.y + LABEL_GAP }
  }

  /** Starts listening. */
  start() {
    this.doc.addEventListener('pointermove', this.onMove, { passive: true })
    this.doc.addEventListener('scroll', this.reset, { passive: true })
    this.doc.addEventListener('click', this.reset)
    this.doc.documentElement.addEventListener('pointerleave', this.reset)
  }

  /** Stops listening and undoes any effect in progress. */
  stop() {
    this.doc.removeEventListener('pointermove', this.onMove)
    this.doc.removeEventListener('scroll', this.reset)
    this.doc.removeEventListener('click', this.reset)
    this.doc.documentElement.removeEventListener('pointerleave', this.reset)
    this.reset()
  }

  /** Coalesces pointer events to one update per frame. */
  onMove(event) {
    if (event.pointerType !== 'mouse') return
    const { target, clientX: x, clientY: y } = event
    cancelAnimationFrame(this.frame)
    this.frame = requestAnimationFrame(() => {
      this.moveSpotlight(target.closest?.('[data-spotlight]'), { x, y })
      this.moveMagnet(target.closest?.('[data-magnetic]'), { x, y })
      this.moveLabel(target.closest?.('[data-cursor]'), { x, y })
    })
  }

  /** Points the element's light at the pointer. */
  moveSpotlight(element, point) {
    if (!element) return
    const box = element.getBoundingClientRect()
    element.style.setProperty('--mx', `${point.x - box.left}px`)
    element.style.setProperty('--my', `${point.y - box.top}px`)
  }

  /** Leans the element towards the pointer, releasing the previous one. */
  moveMagnet(element, point) {
    if (element !== this.magnet) this.releaseMagnet()
    if (!element) return
    const box = element.getBoundingClientRect()
    // The box already includes the current shift; remove it, or the element would chase itself.
    const center = {
      x: box.left + box.width / 2 - this.offset.x,
      y: box.top + box.height / 2 - this.offset.y,
    }
    this.offset = PointerEffects.magnetOffset(center, point)
    this.magnet = element
    element.style.translate = `${this.offset.x}px ${this.offset.y}px`
  }

  /** Returns the current magnetic element to its place. */
  releaseMagnet() {
    if (this.magnet) this.magnet.style.translate = ''
    this.magnet = null
    this.offset = { x: 0, y: 0 }
  }

  /** Shows the element's label beside the pointer, or hides it when there is none. */
  moveLabel(element, point) {
    if (!element) {
      this.hideLabel()
      return
    }
    this.label.textContent = element.dataset.cursor
    const { x, y } = PointerEffects.labelPosition(
      point,
      this.label.offsetWidth,
      this.doc.documentElement.clientWidth,
    )
    this.label.style.translate = `${x}px ${y}px`
    this.label.dataset.visible = 'true'
  }

  /** Hides the pointer label. */
  hideLabel() {
    delete this.label.dataset.visible
  }

  /** Clears every effect: the pointer left, clicked, or the page moved under it. */
  reset() {
    cancelAnimationFrame(this.frame)
    this.releaseMagnet()
    this.hideLabel()
  }
}
