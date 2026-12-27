import { tokenize, TOKEN_CLASS } from '@/lib/highlight'

/**
 * Styled code block with a filename header bar. Syntax highlighting is done by
 * a tiny in-repo tokenizer (no third-party dependency) rendered as React spans,
 * so it stays SSG-safe and on the mono token (Martian Mono) from the design system.
 * `sample` = { filename, language, code }; `language` is a display name ('Kotlin').
 *
 * Changelog: 2026-11-29 - The language label is plain sentence-case text in the text face. It was
 *            a tiny tracked-caps mono label, the eyebrow style CLAUDE.md §3 retired, and its
 *            capitals came from CSS, so the data now holds the proper name instead.
 *            2026-11-29 - Removed the three fake window-control dots before the filename. They
 *            dressed a code sample up as a macOS window; the filename alone labels it.
 *            2026-12-27 - The code scrolls from the keyboard in every browser (Safari does not focus a
 *            scroll box by itself), a sideways swipe at its end no longer goes back a page, the
 *            filename lines up with the code, and the block takes the 12 px tile radius.
 */
export default function CodeSample({ sample }) {
  const { filename, language, code } = sample
  const tokens = tokenize(code)
  return (
    <figure className="overflow-hidden rounded-lg bg-secondary">
      <figcaption className="flex items-center justify-between gap-4 px-4 pb-2 pt-4 sm:px-5">
        <span className="min-w-0 break-words font-mono text-xs text-muted-foreground">{filename}</span>
        {language && (
          <span className="flex-none text-xs font-medium text-muted-foreground">
            {language}
          </span>
        )}
      </figcaption>
      {/* The ring is inset because the figure clips anything drawn outside it. */}
      <pre
        tabIndex={0}
        role="group"
        aria-label={`Code: ${filename}`}
        className="overflow-x-auto overscroll-x-contain rounded-lg px-4 pb-4 pt-3 text-[0.8rem] leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-5 sm:pb-5"
      >
        <code className="font-mono text-foreground">
          {tokens.map((tok, i) =>
            TOKEN_CLASS[tok.t] ? (
              <span key={i} className={TOKEN_CLASS[tok.t]}>
                {tok.v}
              </span>
            ) : (
              tok.v
            ),
          )}
        </code>
      </pre>
    </figure>
  )
}
