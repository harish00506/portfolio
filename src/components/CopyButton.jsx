/**
 * Why: A mailto link opens the wrong thing, or nothing, for anyone who uses webmail. Copying the address
 *      is what they do next, by hand.
 * What: A button that copies text and says that it did.
 * Result: The label changes to a confirmation for two seconds, at the same button size, and screen readers
 *         hear it. If the browser refuses, the button says so rather than claiming success.
 * Changelog: 2026-12-26 - Created.
 *            2026-12-27 - The buttons beside it no longer jump when the label changes, a refusal stays up long
 *            enough to read, and screen readers hear the outcome once.
 */
import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const COPIED = 'Copied'
const BLOCKED = 'Copy blocked, select it instead'
// A confirmation is a glance; a refusal is a sentence to read and act on.
const RESET_MS = { [COPIED]: 2000, [BLOCKED]: 5000 }

/**
 * Input:  text - string to copy. label - the button's resting label.
 * Output: <button> plus a visually hidden live region.
 */
export default function CopyButton({ text, label }) {
  const [message, setMessage] = useState('')
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  /** Copies, reports the outcome, then returns to the resting label. */
  async function copy() {
    let outcome = COPIED
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      outcome = BLOCKED
    }
    setMessage(outcome)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMessage(''), RESET_MS[outcome])
  }

  const Icon = message === COPIED ? Check : Copy
  return (
    <>
      {/* The name stays put while the label changes: the status line below already says the outcome. */}
      <Button
        variant="outline"
        className="h-auto min-h-11 whitespace-normal text-left"
        aria-label={label}
        onClick={copy}
      >
        <Icon key={message} className={message ? 'icon-swap' : undefined} />
        <span className="grid">
          {/* Holds the resting width, so "Copied" does not pull the next buttons sideways. */}
          <span aria-hidden="true" className={cn('[grid-area:1/1]', message && 'invisible', message === BLOCKED && 'hidden')}>
            {label}
          </span>
          {message && <span className="[grid-area:1/1]">{message}</span>}
        </span>
      </Button>
      <span role="status" className="sr-only">{message}</span>
    </>
  )
}
