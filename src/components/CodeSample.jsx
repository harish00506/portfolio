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
 */
export default function CodeSample({ sample }) {
  const { filename, language, code } = sample
  const tokens = tokenize(code)
  return (
    <figure className="overflow-hidden bg-secondary">
      <figcaption className="flex items-center justify-between bg-muted/60 px-4 py-2.5">
        <span className="flex items-center gap-2">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary/60" />
          </span>
          <span className="ml-1 font-mono text-xs text-muted-foreground">{filename}</span>
        </span>
        {language && (
          <span className="text-xs font-medium text-muted-foreground">
            {language}
          </span>
        )}
      </figcaption>
      <pre className="overflow-x-auto p-4 text-[0.8rem] leading-relaxed sm:p-5">
        <code className="font-mono text-foreground/90">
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
