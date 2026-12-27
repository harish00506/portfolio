/**
 * Why: A project page has to read like a case study: the facts up front, how the system is built, the
 *      story, an honest look back, and a way on to the next project.
 * What: The /works/:slug route. Reads the project from src/data/portfolio.js and composes the
 *       case-study sections from presentational components.
 * Result: One prerendered case study per project, or the 404 page for an unknown slug.
 * Changelog: 2026-09-12 - Rebuilt for the Switchboard layout: details block, architecture flow,
 *            reflection and previous/next links. The body no longer waits on an animation to be visible,
 *            so the prerendered HTML reads correctly before (and without) JavaScript.
 *            2026-11-29 - No arrow on the back link, commas for the category line, and no eyebrow over the chapter or journal headings.
 *            2026-11-29 - "All work" and "All entries" are 44 px tall tap targets.
 *            2026-11-29 - A project spanning several pages shows ProjectSubNav under "All work"; its app, documents and design buttons left the header.
 *            2026-11-29 - The result figures moved from the Result chapter to just under the header.
 *            2026-11-29 - Reading time in the category line, and an "On this page" list on case studies long enough to need one.
 *            2026-12-26 - Screenshots come from src/data/screenshots.js.
 *            2026-12-27 - Chapter lines cut from about 100 characters to 75 (as in ProseBlock), journal entries start on the
 *            chapters' text column, and one or three screenshots no longer leave an empty half row.
 */
import { Link, useParams } from 'react-router-dom'
import { ExternalLink, Github } from 'lucide-react'
import { projects, getProjectBySlug, projectPages } from '../data/portfolio.js'
import { screenshotsFor } from '../data/screenshots.js'
import { publishedEntriesForProject } from '../data/journal.js'
import ArchitectureDiagram from '../components/ArchitectureDiagram.jsx'
import CodeSample from '../components/CodeSample.jsx'
import MetricStat from '../components/MetricStat.jsx'
import ProjectDetails from '../components/ProjectDetails.jsx'
import ProjectPager from '../components/ProjectPager.jsx'
import Reflection, { reflectionHeading } from '../components/Reflection.jsx'
import OnThisPage from '../components/OnThisPage.jsx'
import ProjectRoadmap, { roadmapHeading } from '../components/ProjectRoadmap.jsx'
import ProjectSubNav from '../components/ProjectSubNav.jsx'
import ReadingProgress from '../components/ReadingProgress.jsx'
import Screenshot from '../components/Screenshot.jsx'
import { Button } from '@/components/ui/button'
import { countWords, readingMinutes, contentsWorthShowing } from '@/lib/readingTime'
import { uniqueHeadingId } from '@/lib/headingId'
import { formatDay } from '@/lib/formatDay'
import NotFoundPage from './NotFoundPage.jsx'

// The build-journal section's heading, shared by its h2 and the contents list.
const journalHeading = { id: 'journal-title', label: 'How the thinking moved' }

/**
 * Classes for the Action chapter's screenshots. One alone sits under the text column; an odd set opens
 * with a full-width picture. Both used to leave half a row empty.
 *
 * Input:  count - how many screenshots there are. Output: a class string.
 */
function screenGrid(count) {
  if (count === 1) return 'md:ml-[15rem]' // the chapter grid's 12rem label column plus its 3rem gap
  return `grid gap-6 sm:grid-cols-2 ${count % 2 ? 'sm:[&>figure:first-child]:col-span-2' : ''}`
}

/**
 * One chapter of the story (Situation, Task, Action or Result): the label beside a readable text
 * column, with any wide media (code, screenshots, metrics) spanning the full width below.
 *
 * Input:  id - the h2's id, for the contents list; label - chapter name; heading - optional
 *         descriptive h2; text - narrative string; media - optional React node.
 * Output: <section>, or null when the chapter has neither text nor media.
 */
function Chapter({ id, label, heading, text, media }) {
  if (!text && !media) return null
  // With a `heading`, the descriptive line is the h2 and the STAR label is not shown: a small
  // coloured "Situation" over the real heading was an eyebrow, and nobody searches for it. Without
  // one, the label stays the h2 so the older case studies keep their heading outline unchanged.
  return (
    <section className="reveal pt-10">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12">
        {heading ? (
          <span aria-hidden className="hidden md:block" />
        ) : (
          <h2 id={id} className="text-sm font-medium text-primary md:pt-1.5">{label}</h2>
        )}
        <div>
          {heading && (
            <h2 id={id} className="display max-w-[30ch] text-balance text-2xl font-bold leading-tight text-foreground sm:text-3xl">
              {heading}
            </h2>
          )}
          {text && (
            <p className={`max-w-[52ch] text-pretty text-lg leading-relaxed text-foreground${heading ? ' mt-5' : ''}`}>
              {text}
            </p>
          )}
        </div>
      </div>
      {media && <div className="mt-8">{media}</div>}
    </section>
  )
}

/**
 * The projects either side of `slug` in listing order, wrapping at both ends so every case study
 * links onward.
 *
 * Input:  slug - the current project's slug (known to exist).
 * Output: { prev, next } project objects.
 */
function neighbours(slug) {
  const i = projects.findIndex((p) => p.slug === slug)
  const at = (k) => projects[(k + projects.length) % projects.length]
  return { prev: at(i - 1), next: at(i + 1) }
}

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  if (!project) return <NotFoundPage />

  const { name, blurb, tags, categories = [], links = {}, note, star = {}, details, diagram, reflection, roadmap } =
    project
  const entries = publishedEntriesForProject(slug)
  const action = star.action ?? {}
  const headings = star.headings ?? {}
  const pages = projectPages(project)
  const samples = action.samples ?? []
  const screenshots = screenshotsFor(slug)
  const metrics = star.result?.metrics ?? []
  const { prev, next } = neighbours(slug)

  // The four STAR chapters, in order; a chapter with neither text nor media is not rendered.
  const usedIds = new Set()
  const chapters = [
    { label: 'Situation', heading: headings.situation, text: star.situation },
    { label: 'Task', heading: headings.task, text: star.task },
    { label: 'Action', heading: headings.action, text: action.narrative, hasMedia: samples.length + screenshots.length > 0 },
    { label: 'Result', heading: headings.result, text: star.result?.narrative },
  ]
    .filter((c) => c.text || c.hasMedia)
    .map((c) => ({ ...c, id: uniqueHeadingId(c.heading ?? c.label, usedIds) }))

  // Reading time and the contents list (Laws of UX audit: Goal-Gradient Effect, Working Memory).
  const minutes = readingMinutes(countWords([blurb, star, details?.responsibilities, reflection, roadmap]))
  const contents = [
    ...chapters.map((c) => ({ id: c.id, label: c.heading ?? c.label })),
    roadmap && roadmapHeading,
    entries.length > 0 && journalHeading,
    reflection?.length > 0 && reflectionHeading,
  ].filter(Boolean)

  const actionMedia =
    samples.length || screenshots.length ? (
      <div className="space-y-6">
        {samples.map((sample) => (
          <CodeSample key={sample.filename} sample={sample} />
        ))}
        {screenshots.length > 0 && (
          <div className={screenGrid(screenshots.length)}>
            {screenshots.map((shot) => (
              <Screenshot key={shot.src} shot={shot} />
            ))}
          </div>
        )}
      </div>
    ) : null

  // The result figures lead the page, under the header: the Laws of UX audit (Serial Position
  // Effect) found the outcome sat 6.5 screens into a 13-screen case study on a phone.
  const resultFigures = metrics.length ? (
    <section aria-label="Results" className="mt-12 grid gap-2 sm:grid-cols-3">
      {metrics.map((m) => (
        <MetricStat key={m.label} metric={m} />
      ))}
    </section>
  ) : null

  return (
    <article className="reading pb-24 pt-28 sm:pt-32">
      <ReadingProgress />
      <div className="container-x">
        <Link
          to="/works"
          className="group inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          All work
        </Link>

        <ProjectSubNav name={name} pages={pages} current={`/works/${slug}`} className="mt-2" />

        <header className={pages.length ? 'mt-8' : 'mt-10'}>
          <h1 data-morph={`/works/${slug}`} className="display max-w-[14ch] text-balance text-[clamp(min(3rem,17vw),10vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.04em] text-foreground">
            {name}
          </h1>
          <p className="kicker mt-4 flex-wrap gap-x-4 gap-y-0.5">
            {[...categories, 'Case study', `${minutes} min read`].join(', ')}
            {note && <span className="text-brand-accent">{note}</span>}
          </p>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-foreground">{blurb}</p>

          {(links.live || links.github) && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {links.live && (
                <Button className="h-11" asChild>
                  <a href={links.live} target="_blank" rel="noreferrer">
                    <ExternalLink />
                    Live site
                  </a>
                </Button>
              )}
              {links.github && (
                <Button variant="outline" className="h-11" asChild>
                  <a href={links.github} target="_blank" rel="noreferrer">
                    <Github />
                    Source code
                  </a>
                </Button>
              )}
            </div>
          )}
        </header>

        {resultFigures}

        {contentsWorthShowing(contents.length, minutes) && <OnThisPage items={contents} />}

        <div className="mt-14">
          <ProjectDetails details={details} stack={tags} />
        </div>

        {diagram && (
          <div className="mt-14">
            <ArchitectureDiagram diagram={diagram} />
          </div>
        )}

        <div className="mt-16 space-y-14">
          {chapters.map((c) => (
            <Chapter
              key={c.label}
              id={c.id}
              label={c.label}
              heading={c.heading}
              text={c.text}
              media={c.label === 'Action' ? actionMedia : null}
            />
          ))}
        </div>

        {roadmap && (
          <div className="mt-20">
            <ProjectRoadmap roadmap={roadmap} />
          </div>
        )}

        {entries.length > 0 && (
          <section aria-labelledby={journalHeading.id} className="mt-20">
            <h2
              id={journalHeading.id}
              className="display text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl"
            >
              {journalHeading.label}
            </h2>
            <p className="mt-4 max-w-[52ch] leading-relaxed text-muted-foreground">
              Dated entries on the decisions behind this project, each linking to the record it came
              from.
            </p>
            <ul className="mt-8">
              {entries.map((entry) => (
                <li key={entry.slug}>
                  <Link
                    to={`/journal/${entry.slug}`}
                    className="group flex flex-col gap-1.5 rounded-sm py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-row sm:items-baseline sm:gap-6 md:gap-12"
                  >
                    <time
                      dateTime={entry.date}
                      className="flex-none text-sm font-medium tabular-nums sm:w-28 md:w-48 text-muted-foreground"
                    >
                      {formatDay(entry.date)}
                    </time>
                    <span className="min-w-0">
                      <span className="block text-lg font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
                        {entry.title}
                      </span>
                      <span className="mt-1 block max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
                        {entry.summary}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/journal"
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              All entries
            </Link>
          </section>
        )}

        {reflection?.length > 0 && (
          <div className="mt-20">
            <Reflection items={reflection} />
          </div>
        )}

        <div className="mt-20">
          <ProjectPager prev={prev} next={next} />
        </div>
      </div>
    </article>
  )
}
