/**
 * Why: A mailto link opens the wrong thing, or nothing, for anyone who uses webmail. Copying the address
 *      is what they do next, by hand.
 * What: A button that copies text and says that it did.
 * Result: The label changes to a confirmation for two seconds, and screen readers hear it. If the browser
 *         refuses, the button says so rather than claiming success.
 * Changelog: 2026-12-26 - Created.
 */
import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'

const RESET_MS = 2000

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
    try {
      await navigator.clipboard.writeText(text)
      setMessage('Copied')
    } catch {
      setMessage('Copy blocked, select it instead')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMessage(''), RESET_MS)
  }

  const Icon = message === 'Copied' ? Check : Copy
  return (
    <>
      <Button variant="outline" className="h-11" onClick={copy}>
        <Icon key={message} className="icon-swap" />
        {message || label}
      </Button>
      <span role="status" className="sr-only">{message}</span>
    </>
  )
}
