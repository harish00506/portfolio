/**
 * Why: The works list and the home page need a scannable summary of each project that leads into its
 *      case study.
 * What: One project card.
 * Result: A fully clickable card (stretched link) with the project's category, name, blurb, highlights
 *         and stack; external links sit above the overlay so they stay separately clickable.
 * Changelog: 2026-09-12 - Category kicker replaces the running index number (Switchboard restyle).
 *            2026-10-31 - Title leads; categories and the featured mark moved under it. No outline,
 *            shadow or top bar: the card is a white surface on the grey section.
 *            2026-11-29 - Plain <article>: no scroll reveal, no hover lift, no hover arrow, no "→"
 *            after the inner links, and categories joined with commas instead of middle dots.
 *            2026-11-29 - Tap targets: the GitHub icon (was 18 x 18 px) and the two inner links
 *            (were 20 px tall) now give a 44 px hit area; Lighthouse's target-size audit failed them.
 *            2026-12-26 - The tag badges no longer sit above the card's link: clicking one did nothing.
 *            Pointer light and label, scroll reveal, and a title that travels to the case study.
 *            2026-12-26 - A project with a colour world wears it on its card.
 *            2026-12-26 - `layout`: a wide lead card and a compact one for the home page.
 *            2026-12-26 - `shot`: a screenshot across the top of the card.
 *            2026-12-27 - The focus ring is drawn on the card itself, which was cutting it off. Hover
 *            colour and movement only for a pointer that hovers. Titles wrap instead of being cut off
 *            at 200% text. A lead card can take a `shot` too, for phones.
 */
import { Link } from 'react-router-dom'
import { Github, Star } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { ColourWorld } from '../lib/colourWorld.js'

/**
 * Project card. The stretched-link overlay makes the whole card clickable without invalid nested
 * <a> elements.
 *
 * Input:  project - a project object from portfolio.js ({ slug, name, blurb, categories, highlights,
 *         tags, links, featured, note }).
 *         headingLevel - 2 where the card sits directly under the page's <h1> (/works), 3 where a
 *         section <h2> comes between (the home page). Mirrors Section's own `headingLevel` prop.
 *         layout - 'full' (/works), 'lead' (wide, two columns: the home page's first project) or
 *         'compact' (no highlights, so the home page can be scanned; the case study has them).
 *         shot - optional { src, width, height } from screenshots.js, shown across the top.
 *         On a lead card with a cover it shows on phones only.
 *         className - extra classes for the grid cell, e.g. a column span.
 * Output: <article>.
 * Changelog: 2026-10-24 - headingLevel added; /works went <h1> straight to <h3>, leaving a hole in
 *            the screen-reader outline.
 *            2026-11-29 - forwardRef, motion and `delay` removed with the scroll reveal.
 */
export default function ProjectCard({ project, headingLevel = 3, layout = 'full', shot, className }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  const lead = layout === 'lead'
  const { slug, name, blurb, categories = [], highlights, tags, links = {}, featured, note, appPage, docsPage, cover, world } =
    project

  return (
    <article
      data-spotlight
      style={{ '--card-name': `card-${slug}` }}
      className={cn(
        'reveal spotlight press filter-card group relative flex h-full flex-col overflow-hidden rounded-lg bg-card p-6 sm:p-8',
        // The ring belongs to the card: on the link inside, `overflow-hidden` would clip it away.
        'has-[>a:focus-visible]:ring-2 has-[>a:focus-visible]:ring-ring has-[>a:focus-visible]:ring-offset-2 has-[>a:focus-visible]:ring-offset-background',
        // A project with its own colours shows them here first, so its pages are no surprise.
        world && [ColourWorld.className(world), 'bg-background'],
        lead && 'lg:p-12',
        lead && cover && 'lg:pr-[25rem]',
        className,
      )}
    >
      {/* Stretched link: makes the entire card clickable to the detail page. */}
      <Link
        to={`/works/${slug}`}
        data-cursor="Read case study"
        aria-label={`${name}, view case study`}
        className="absolute inset-0 z-0 rounded-lg focus:outline-none"
      />

      {/* A screen of the project, cut off by the card's lower edge. Decorative: the gallery below shows
          it in full with a caption. */}
      {lead && cover && (
        <img
          src={cover.src}
          alt=""
          width={cover.width}
          height={cover.height}
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute right-12 top-12 hidden w-72 rounded-lg ring-1 ring-border transition-transform duration-300 ease-out motion-safe:[@media(hover:hover)]:group-hover:-translate-y-3 lg:block"
        />
      )}

      {/* The case study repeats this picture with its caption, so here it is decorative. */}
      {shot && (
        <img
          src={shot.src}
          alt=""
          width={shot.width}
          height={shot.height}
          loading="lazy"
          decoding="async"
          className={cn(
            'pointer-events-none -mx-6 -mt-6 mb-6 aspect-[16/10] w-[calc(100%+3rem)] max-w-none border-b border-border object-cover object-top sm:-mx-8 sm:-mt-8 sm:w-[calc(100%+4rem)]',
            // A lead card is wider than a phone screenshot is; stretched across it, the picture blurs.
            lead && cover && 'sm:hidden',
          )}
        />
      )}

      {/* Title first; the categories and the featured mark sit under it as one plain line. */}
      <div className="flex items-start justify-between gap-4">
        <Heading
          data-morph={`/works/${slug}`}
          className={cn(
            // `anywhere` breaks a word only when it cannot fit, which happens at 200% text on a phone.
            'display min-w-0 font-bold text-foreground transition-colors [overflow-wrap:anywhere] [@media(hover:hover)]:group-hover:text-primary',
            lead
              ? 'text-[clamp(3rem,8vw,6.5rem)] leading-[0.9] tracking-[-0.04em]'
              : 'text-[2rem] leading-[1.02] tracking-[-0.025em] sm:text-[2.25rem]',
          )}
        >
          {name}
        </Heading>
        {links.github && (
          <a
            href={links.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${name} source code`}
            className="relative z-10 -m-[13px] flex-none mt-[-7px] rounded-sm p-[13px] text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Github size={18} />
          </a>
        )}
      </div>

      <p className="mt-3 flex flex-wrap items-center gap-x-3 text-sm text-muted-foreground">
        {categories.join(', ')}
        {featured && (
          <span className="flex items-center gap-1 font-medium text-primary">
            <Star size={13} aria-hidden className="fill-primary text-primary" />
            Featured
          </span>
        )}
      </p>

      {note && (
        <p className="mt-1.5 text-sm font-medium text-brand-accent">
          {note}
        </p>
      )}

      {/* The card itself links to the case study. A project with its own page needs a second,
          separately clickable link — and it puts that page one hop from the home page and /works,
          which are the pages with the most inbound weight. `z-10` keeps it above the card overlay. */}
      {(appPage || docsPage) && (
        <div className="relative z-10 mt-0.5 flex flex-wrap items-center gap-x-5">
          {[
            { to: appPage, label: 'What the app does' },
            { to: docsPage, label: 'The documents' },
          ]
            .filter((l) => l.to)
            .map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-foreground underline decoration-primary underline-offset-[3px] transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {l.label}
              </Link>
            ))}
        </div>
      )}

      <p className={cn('mt-4 max-w-[62ch] leading-relaxed text-foreground', lead && 'text-lg')}>{blurb}</p>

      {layout !== 'compact' && highlights?.length > 0 && (
        <ul className={cn('mt-5 space-y-2', lead && 'max-w-[62ch]')}>
          {highlights.map((h, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-muted-foreground">
              <span className="mt-2 h-1 w-1 flex-none rounded-full bg-primary" />
              {h}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-6">
        {tags.slice(0, 5).map((t) => (
          <Badge key={t} variant="tech">
            {t}
          </Badge>
        ))}
        {tags.length > 5 && (
          <span className="text-sm font-medium text-muted-foreground">
            +{tags.length - 5}
          </span>
        )}
      </div>
    </article>
  )
}
