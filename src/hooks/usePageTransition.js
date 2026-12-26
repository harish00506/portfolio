/**
 * Why: A route change used to swap the page in one frame, always at the top, with the first page's title
 *      left in the browser tab. Going Back from a case study lost the reader's place in the list, which
 *      no ordinary website does (Jakob's Law).
 * What: The hook App.jsx uses to decide which location to render. It holds the old page until the browser
 *       has captured it, then swaps, sets the title and places the scroll in one step.
 * Result: Animated page changes, Back and Forward that return to where the reader was, and a correct tab
 *         title. Without View Transitions support, or with reduced motion, only the animation is missing.
 * Changelog: 2026-12-26 - Crossing into or out of a colour world (Rekhon) has its own transition.
 *            2026-12-26 - Created. The scroll-to-top effect moved here from Layout.jsx.
 */
import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLocation, useNavigationType } from 'react-router-dom'
import { profile, worldFor } from '../data/portfolio.js'
import { ColourWorld } from '../lib/colourWorld.js'
import { viewTransitions } from '../lib/viewTransition.js'

/** Identifies one history entry. Native #anchor entries all share the key "default", hence the path. */
const entryKey = ({ key, pathname, hash }) => `${key}:${pathname}${hash}`

/** Output: the element a location's #hash points at, or null. */
const hashTarget = ({ hash }) => (hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null)

/**
 * The tab title for a page reached without a page load. The prerender writes the full search title into
 * each HTML file; in-app navigation never loads that file, so the page's own heading is used.
 * Input:  pathname - string. Output: string.
 */
function titleFor(pathname) {
  const heading = document.querySelector('main h1')?.textContent.trim()
  if (pathname === '/' || !heading) return `${profile.name} | ${profile.title}`
  return `${heading} | ${profile.name}`
}

/**
 * Takes scroll restoration over from the browser, which would otherwise move the old page before it is
 * captured. Reloads stay with the browser: it is handed back whenever the page is left.
 */
function useManualScrollRestoration() {
  useEffect(() => {
    const manual = () => { window.history.scrollRestoration = 'manual' }
    const auto = () => { window.history.scrollRestoration = 'auto' }
    // Not before load: the browser may still be restoring the position of a reloaded page.
    if (document.readyState === 'complete') manual()
    else window.addEventListener('load', manual, { once: true })
    window.addEventListener('pageshow', manual)
    window.addEventListener('pagehide', auto)
    return () => {
      auto()
      window.removeEventListener('load', manual)
      window.removeEventListener('pageshow', manual)
      window.removeEventListener('pagehide', auto)
    }
  }, [])
}

/**
 * Keeps one ColourWorld for the page: colours the first page, and notes every click before the router
 * acts on it. Output: a ref holding the ColourWorld (null until mounted).
 */
function useColourWorld(pathname) {
  const ref = useRef(null)
  useEffect(() => {
    const world = new ColourWorld(window)
    ref.current = world
    world.apply(worldFor(pathname))
    const note = (event) => world.noteClick(event)
    document.addEventListener('click', note, true)
    return () => document.removeEventListener('click', note, true)
    // Only the page that loaded: later pages are coloured inside the transition.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return ref
}

/**
 * Input:  none (reads the router's location).
 * Output: the location to render; pass it to <Routes location>. It trails the router's own location by
 *         the moment it takes to capture the old page.
 */
export function usePageTransition() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const [shown, setShown] = useState(location)
  const shownRef = useRef(shown)
  const positions = useRef(new Map())
  const colours = useColourWorld(location.pathname)
  useManualScrollRestoration()

  useEffect(() => {
    const previous = shownRef.current
    if (location === previous) return

    positions.current.set(entryKey(previous), window.scrollY)
    shownRef.current = location
    const saved = navigationType === 'POP' ? positions.current.get(entryKey(location)) : undefined

    // Same page: an in-page anchor. No page change to animate, and a smooth scroll is right here.
    if (location.pathname === previous.pathname) {
      setShown(location)
      const target = hashTarget(location)
      if (target) target.scrollIntoView({ behavior: 'smooth' })
      else window.scrollTo(0, saved ?? 0)
      return
    }

    const swap = () => {
      flushSync(() => setShown(location))
      colours.current.apply(worldFor(location.pathname))
      document.title = titleFor(location.pathname)
      // "instant" because <html> has scroll-behavior: smooth, and a new page must not scroll into place.
      if (saved !== undefined) window.scrollTo({ top: saved, behavior: 'instant' })
      else if (hashTarget(location)) hashTarget(location).scrollIntoView({ behavior: 'instant' })
      else window.scrollTo({ top: 0, behavior: 'instant' })
    }
    const kind = ColourWorld.kind(worldFor(previous.pathname), worldFor(location.pathname))
    const origin = kind === 'page' ? null : colours.current.origin(kind, navigationType === 'POP')
    // Queued so flushSync never runs inside React's own effect phase, where it would be ignored.
    queueMicrotask(() =>
      viewTransitions().run(swap, { kind, origin, morphIds: [location.pathname, previous.pathname] }),
    )
  }, [location, navigationType, colours])

  return shown
}
