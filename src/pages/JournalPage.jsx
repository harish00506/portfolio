import { Link } from 'react-router-dom'
import Section from '../components/Section.jsx'
import { Badge } from '@/components/ui/badge'
import { journalMeta, publishedEntries, plannedEntries } from '../data/journal.js'
import { formatDay } from '../lib/formatDay.js'

/**
 * Why: The case studies say what each project became; they cannot show the order the decisions
 *      arrived in. This index is the other half, and it is also where the publishing cadence is
 *      stated rather than left for a reader to infer from two dates.
 * What: /journal — published entries newest first, then the planned schedule.
 * Result: A reader sees what has been written, what is coming and when, and that the two are
 *         different kinds of thing.
 * Changelog: 2026-10-11 - Created.
 *            2026-10-31 - Scroll motion: the intro, each section heading and each entry's
 *            parts reveal in sequence. Restyle: real h2s, planned entries on a tone step instead
 *            of a dashed rule, full-ink summaries.
 *            2026-11-29 - Scroll reveals removed.
 *            2026-12-26 - Entries reveal on scroll again, in CSS (src/motion.css).
 *            2026-12-27 - "Published" and "Planned" are a step larger than the entry titles they
 *            group (both were 30 px); text columns hold about 75 characters; planned titles are
 *            headings, and their source links are 44 px tap targets.
 */

/**
 * One published entry in the list.
 *
 * Input:  entry - a journal entry with status 'published'. Each part reveals in turn: the title,
 *         the date under it, the summary, then the tags.
 * Output: <li> linking to the entry's page.
 */
function PublishedRow({ entry }) {
  const { slug, title, date, summary, tags = [], compiled } = entry
  return (
    <li className="reveal">
        <Link
          to={`/journal/${slug}`}
          className="group block rounded-sm py-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          <h3 data-morph={`/journal/${slug}`} className="display max-w-[30ch] text-balance break-words text-2xl font-bold leading-tight text-foreground transition-colors group-hover:text-primary sm:text-3xl">
            {title}
          </h3>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <time
              dateTime={date}
              className="text-sm font-medium text-muted-foreground"
            >
              {formatDay(date)}
            </time>
            {compiled && (
              <span className="text-sm font-medium text-brand-accent">
                Compiled
              </span>
            )}
          </div>
          <p className="mt-3 max-w-[52ch] text-pretty leading-relaxed text-foreground">
            {summary}
          </p>

          {tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {tags.map((t, i) => (
                <span key={t} className="inline-flex">
                  <Badge variant="secondary">{t}</Badge>
                </span>
              ))}
            </div>
          )}
        </Link>
    </li>
  )
}

/**
 * One planned entry — a date and a scope, deliberately not a link.
 *
 * Input:  entry - a journal entry with status 'planned'.
 * Output: <li>.
 */
function PlannedRow({ entry }) {
  const { title, date, scope, source } = entry
  return (
    <li className="flex flex-col gap-1.5 rounded-lg bg-secondary p-5 sm:flex-row sm:gap-6 sm:p-6">
      <time
        dateTime={date}
        className="min-w-[8.5rem] flex-none text-sm font-medium text-muted-foreground"
      >
        {formatDay(date)}
      </time>
      <div className="min-w-0">
        <h3 className="font-medium leading-snug text-foreground">{title}</h3>
        {scope && <p className="mt-1 max-w-[52ch] text-pretty leading-relaxed text-foreground">{scope}</p>}
        {source && (
          <a
            href={source.href}
            target="_blank"
            rel="noreferrer"
            className="-mb-3 inline-block max-w-full break-words rounded-sm py-3 text-sm font-medium text-foreground underline decoration-primary underline-offset-[3px] transition-colors hover:text-primary hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {source.label}
          </a>
        )}
      </div>
    </li>
  )
}

export default function JournalPage() {
  return (
    <Section
      id="journal"
      title={journalMeta.title}
      className="pt-28 sm:pt-32"
      headingLevel={1}
    >
      <div>
        <p className="max-w-[52ch] text-pretty text-xl leading-relaxed text-foreground">
          {journalMeta.intro}
        </p>
        <p className="mt-5 max-w-[56ch] text-pretty text-sm leading-relaxed text-muted-foreground">
          {journalMeta.provenanceNote}
        </p>
      </div>

      {publishedEntries.length > 0 && (
        <>
          <div className="mt-16 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="display text-3xl font-bold leading-tight text-foreground sm:text-4xl">Published</h2>
            <span className="text-sm font-medium text-muted-foreground">
              {publishedEntries.length} entries
            </span>
          </div>
          <ul>
            {publishedEntries.map((entry) => (
              <PublishedRow key={entry.slug} entry={entry} />
            ))}
          </ul>
        </>
      )}

      {plannedEntries.length > 0 && (
        <div className="mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="display text-3xl font-bold leading-tight text-foreground sm:text-4xl">Planned</h2>
            <span className="text-sm font-medium text-muted-foreground">
              {journalMeta.cadenceLabel}
            </span>
          </div>
          <p className="mt-6 max-w-[52ch] text-pretty leading-relaxed text-foreground">
            These are scheduled topics, each tied to a decision already recorded in the repository.
            They are not drafts being withheld, and nothing below has been written yet.
          </p>
          <ul className="mt-9 space-y-3">
            {plannedEntries.map((entry, i) => (
              <PlannedRow key={entry.slug} entry={entry} />
            ))}
          </ul>
        </div>
      )}
    </Section>
  )
}
