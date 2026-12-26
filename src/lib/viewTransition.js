/**
 * Why: Page changes and the /works filter both animate through the browser's View Transitions API, and
 *      both need the same guards: browsers without it, reduced motion, and cleaning up afterwards.
 * What: `ViewTransitions`, a small wrapper with one public method, `run`.
 * Result: The DOM update always happens; the animation around it is an extra when it is possible.
 * Changelog: 2026-12-26 - `origin`, for transitions that grow from a click.
 *            2026-12-26 - Created. Hand-written because React Router v6 only offers view transitions
 *            through its data router, and this site uses BrowserRouter with a custom prerender.
 */

const MORPH = 'morph'

export class ViewTransitions {
  /**
   * Input:  doc - the document (injected so tests can pass a fake).
   *         prefersReducedMotion - () => boolean.
   */
  constructor(doc, prefersReducedMotion) {
    this.doc = doc
    this.prefersReducedMotion = prefersReducedMotion
    this.latest = null
  }

  /** Output: true when the browser can animate and the visitor has not asked for less motion. */
  canAnimate() {
    return typeof this.doc.startViewTransition === 'function' && !this.prefersReducedMotion()
  }

  /**
   * Finds the element that stands for one of the given pages, e.g. a card title and that project's h1.
   * Input:  ids - `data-morph` values in order of preference.
   * Output: the first matching element, or null.
   */
  findMorph(ids) {
    const elements = [...this.doc.querySelectorAll('[data-morph]')]
    for (const id of ids) {
      const match = elements.find((el) => el.dataset.morph === id)
      if (match) return match
    }
    return null
  }

  /**
   * Applies a DOM update, animated where possible.
   *
   * Input:  update - synchronous function that changes the DOM.
   *         origin - optional { x, y }: where a world transition starts, as --origin-x / --origin-y.
   *         kind - written to <html data-transition> while it runs, so index.css can style each kind.
   *         morphIds - optional `data-morph` values; an element found on both sides moves between them.
   * Output: none. Only one element is ever named, because duplicate names abort the transition.
   */
  run(update, { kind, morphIds = [], origin = null }) {
    if (!this.canAnimate()) {
      update()
      return
    }

    const root = this.doc.documentElement
    const before = this.findMorph(morphIds)
    let after = null
    root.dataset.transition = kind
    if (origin) {
      root.style.setProperty('--origin-x', `${origin.x}px`)
      root.style.setProperty('--origin-y', `${origin.y}px`)
    }
    if (kind !== 'filter') root.dataset.navigated = 'true'
    if (before) before.style.viewTransitionName = MORPH

    const transition = this.doc.startViewTransition(() => {
      // React may reuse the old node on the new page, so the name comes off before the update.
      if (before) before.style.viewTransitionName = ''
      update()
      after = before ? this.findMorph([before.dataset.morph, ...morphIds]) : null
      if (after) after.style.viewTransitionName = MORPH
    })
    this.latest = transition

    // A newer navigation skips this one, which rejects `ready`. That is expected, not an error.
    transition.ready.catch(() => {})
    transition.finished.finally(() => {
      if (after) after.style.viewTransitionName = ''
      if (this.latest === transition) delete root.dataset.transition
    })
  }
}

let shared = null

/**
 * The page's one ViewTransitions instance, created on first use because the prerender has no document.
 * Output: ViewTransitions.
 */
export function viewTransitions() {
  shared ??= new ViewTransitions(
    document,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  return shared
}
