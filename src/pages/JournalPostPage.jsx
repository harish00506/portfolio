import { Link, useParams } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import ProseBlock from '../components/ProseBlock.jsx'
import ReadingProgress from '../components/ReadingProgress.jsx'
import OnThisPage from '../components/OnThisPage.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import { Badge } from '@/components/ui/badge'
import { countWords, readingMinutes, contentsWorthShowing } from '@/lib/readingTime'
import { uniqueHeadingId } from '@/lib/headingId'
import { getEntryBySlug, publishedEntries } from '../data/journal.js'
import { formatDay } from '../lib/formatDay.js'
import { getProjectBySlug } from '../data/portfolio.js'

/**
 * Why: A journal entry needs its own URL so it can be linked, shared and indexed on its own terms.
 *      It also needs to be impossible to reach a planned entry's page, because a planned entry has
 *      no body and an empty page would read as a broken one.
 * What: /journal/:slug — renders a published entry's blocks, its provenance link and its neighbours.
 * Result: One readable page per published entry; anything else falls through to the 404.
 * Changelog: 2026-10-11 - Created.
 *            2026-10-31 - Scroll motion: the header rises in with CSS at first paint, the body
 *            reveals block by block (a heading leads its paragraphs), then the source and the
 *            neighbours. Restyle: sentence-case h1, full-ink summary, a real h2 for the source.
 *            2026-11-29 - Scroll reveals removed, and no arrows on the back and earlier/later links.
 *            2026-11-29 - The "Build journal" back link is a 44 px tall tap target.
 *            2026-11-29 - Reading time in the date line, and an "On this page" list for posts long enough to need one.
 *            2026-12-26 - Reading progress bar; the title arrives from the list it was clicked in.
 *            2026-12-27 - "Earlier" and "Later" pointed the wrong way round: the list runs newest
 *            first, so the entry before this one is the later one. The project link in the date
 *            line is underlined, because the plain text beside it is the same colour. A long
 *            identifier in the source label wraps instead of running out of its card at 320 px.
 */

/**
 * The entries published just before and just after this one.
 *
 * Input:  slug - the current entry's slug.
 * Output: { earlier, later }. `publishedEntries` is newest first, so the later entry comes before
 *         this one. Either may be undefined at the ends of the list (no wraparound, because a
 *         two-entry journal would otherwise link an entry to itself).
 */
function neighbours(slug) {
  const i = publishedEntries.findIndex((e) => e.slug === slug)
  return { earlier: publishedEntries[i + 1], later: publishedEntries[i - 1] }
}

export default function JournalPostPage() {
  const { slug } = useParams()
  const entry = getEntryBySlug(slug)

  // A planned entry has no body: it is listed on the index with its date, and has no page.
  if (!entry || entry.status !== 'published') return <NotFoundPage />

  const { title, date, summary, tags = [], body = [], source, compiled, project } = entry
  const { earlier, later } = neighbours(slug)
  const parent = project ? getProjectBySlug(project) : undefined

  // Journal h2 blocks carry no id in the data, so each gets one from its text for the contents list.
  const usedIds = new Set()
  const blocks = body.map((b) => (b.type === 'h2' && !b.id ? { ...b, id: uniqueHeadingId(b.text, usedIds) } : b))
  const contents = blocks.filter((b) => b.type === 'h2').map((b) => ({ id: b.id, label: b.text }))
  const minutes = readingMinutes(countWords([summary, body]))

  return (
    <article className="reading pb-24 pt-28 sm:pt-32">
      <ReadingProgress />
      <div className="container-x">
        <Link
          to="/journal"
          className="group inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Build journal
        </Link>

        <header className="mt-10">
          <h1 data-morph={`/journal/${slug}`} className="display rise max-w-[22ch] text-balance break-words text-[clamp(1.875rem,6vw,4.25rem)] font-extrabold leading-[0.98] text-foreground">
            {title}
          </h1>
          <p style={{ animationDelay: '0.06s' }} className="kicker rise mt-4 flex-wrap">
            <time dateTime={date}>{formatDay(date, 'long')}</time>
            {parent && (
              <>
                <span aria-hidden className="text-muted-foreground">
                  /
                </span>
                <Link
                  to={parent.appPage ?? `/works/${parent.slug}`}
                  className="rounded-sm underline decoration-primary/60 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {parent.name}
                </Link>
              </>
            )}
            <span aria-hidden className="text-muted-foreground">
              /
            </span>
            <span>{minutes} min read</span>
          </p>
          <p style={{ animationDelay: '0.12s' }} className="rise mt-6 max-w-[52ch] text-pretty text-xl leading-relaxed text-foreground">{summary}</p>

          {tags.length > 0 && (
            <div style={{ animationDelay: '0.18s' }} className="rise mt-7 flex flex-wrap gap-2">
              {tags.map((t) => (
                <Badge key={t} variant="secondary">
                  {t}
                </Badge>
              ))}
            </div>
          )}

          {compiled && (
            <p style={{ animationDelay: '0.24s' }} className="rise mt-8 max-w-[56ch] text-pretty rounded-lg bg-secondary p-4 text-sm leading-relaxed text-foreground">
              Compiled from the repository’s decision records and changelog rather than written as a
              first-person account. The reasoning is the project’s; the summarising is editorial.
              {source && ' The record itself is linked at the end.'}
            </p>
          )}
        </header>

        {contentsWorthShowing(contents.length, minutes) && <OnThisPage items={contents} className="mt-12" />}

        <div className="mt-2">
          {blocks.map((block, i) => (
            <div key={i}>
              <ProseBlock block={block} />
            </div>
          ))}
        </div>

        {source && (
          <aside className="mt-16 rounded-lg bg-secondary p-6 sm:p-7">
            <h2 className="display text-xl font-bold text-foreground">Source</h2>
            <a
              href={source.href}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex max-w-full items-start gap-2 rounded-sm py-2.5 text-lg font-medium leading-snug text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="min-w-0 break-words">{source.label}</span>
              <ExternalLink size={16} aria-hidden className="mt-1.5 flex-none" />
            </a>
            <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
              Read the decision at its source instead of taking this summary on trust.
            </p>
          </aside>
        )}

        {(earlier || later) && (
          <nav aria-label="Other entries" className="mt-20 grid gap-6 sm:grid-cols-2">
            {earlier ? (
              <Link
                to={`/journal/${earlier.slug}`}
                className="group rounded-sm py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                <span className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  Earlier
                </span>
                <p className="display mt-2 max-w-[24ch] text-balance text-xl font-bold leading-tight text-foreground transition-colors group-hover:text-primary">
                  {earlier.title}
                </p>
              </Link>
            ) : (
              <span className="hidden sm:block" />
            )}
            {later && (
              <Link
                to={`/journal/${later.slug}`}
                className="group rounded-sm py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:justify-self-end sm:text-right"
              >
                <span className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  Later
                </span>
                <p className="display mt-2 max-w-[24ch] text-balance text-xl font-bold leading-tight text-foreground transition-colors group-hover:text-primary">
                  {later.title}
                </p>
              </Link>
            )}
          </nav>
        )}
      </div>
    </article>
  )
}
