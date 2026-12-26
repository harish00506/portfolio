/**
 * Why: On a card that is one big link, nothing says what a click does until it is clicked.
 * What: The small label that follows the mouse over anything with `data-cursor`, and the place the
 *       site's pointer effects are switched on (see src/lib/pointerEffects.js).
 * Result: Mounted once in Layout. Hidden from assistive technology, which already gets each link's own
 *         name. Never starts for touch screens or reduced motion.
 * Changelog: 2026-12-26 - Created.
 */
import { useEffect, useRef } from 'react'
import { PointerEffects } from '@/lib/pointerEffects'

/** Input: none. Output: the label element, empty and invisible until the pointer needs it. */
export default function CursorLabel() {
  const labelRef = useRef(null)

  useEffect(() => {
    const wanted = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!wanted.matches) return undefined
    const effects = new PointerEffects(document, labelRef.current)
    effects.start()
    return () => effects.stop()
  }, [])

  return <div ref={labelRef} aria-hidden="true" className="cursor-label" />
}
