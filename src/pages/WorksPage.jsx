/**
 * Why: A reader comparing candidates needs the strongest work first, not ten equal cards.
 * What: /works: every project, in two groups (main, then smaller and earlier), with a category filter.
 * Result: The main projects read in full; the rest are there for anyone who wants depth.
 * Changelog: 2026-12-26 - Cards show a screenshot where the project has one.
 *            2026-12-26 - Two groups, and the copy moved to `worksPage` in portfolio.js.
 *            2026-12-27 - The first main project leads at full width and the rest pair up: three narrow
 *            columns left up to 374 px of empty space inside the cards without a picture. The filter is
 *            visible on the grey section, has 44 px targets, and its tabs now control a panel.
 */
import { flushSync } from 'react-dom'
import { useMemo, useState } from 'react'
import Section from '../components/Section.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { viewTransitions } from '@/lib/viewTransition'
import { projects, projectCategories, worksPage } from '../data/portfolio.js'
import { screenshotsFor } from '../data/screenshots.js'

/** The picture on a project's card. Input: project. Output: { src, width, height }, or undefined. */
function shotFor(project) {
  return project && (screenshotsFor(project.slug)[0] ?? project.cover)
}

/**
 * Why: stretched to the height of a card with a picture, a text-only card holds up to 289 px of nothing.
 * Input: cards - the projects that share rows (the lead has its own); index - the card's place in it.
 * Output: true when this card has no picture and the one before or after it has.
 */
function endsAtText(cards, index) {
  return !shotFor(cards[index]) && Boolean(shotFor(cards[index - 1]) || shotFor(cards[index + 1]))
}

export default function WorksPage() {
  const [filter, setFilter] = useState('All')

  const visible = useMemo(() => {
    if (filter === 'All') return projects
    return projects.filter((p) => p.categories.includes(filter))
  }, [filter])

  /** Switches the category; cards that stay glide to their new place. Input: value - category name. */
  function changeFilter(value) {
    viewTransitions().run(() => flushSync(() => setFilter(value)), { kind: 'filter' })
  }

  return (
    <Section id="works" title={worksPage.title} className="pt-28 sm:pt-32" alt headingLevel={1}>
      <p className="mb-10 max-w-[62ch] text-lg leading-relaxed text-foreground sm:text-xl">{worksPage.intro}</p>

      <Tabs value={filter} onValueChange={changeFilter}>
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-full overflow-x-auto">
            <TabsList className="h-auto bg-card">
              {projectCategories.map((cat) => (
                <TabsTrigger
                  key={cat}
                  value={cat}
                  className="min-h-11 px-2.5 transition-colors data-[state=active]:bg-secondary data-[state=active]:shadow-none sm:px-3"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          <span role="status" className="text-sm font-medium text-muted-foreground">
            {visible.length} {visible.length === 1 ? 'project' : 'projects'}
          </span>
        </div>

        {/* One panel for whichever tab is chosen. It has links inside, so it is not a tab stop itself. */}
        <TabsContent value={filter} tabIndex={-1} className="mt-0">
          {worksPage.groups.map(({ id, title, layout, includes }) => {
            const group = visible.filter(includes)
            if (!group.length) return null
            const main = layout === 'full'
            const lead = main && group[0].cover ? group[0] : null
            const rest = group.filter((p) => p !== lead)
            return (
              <section key={id} aria-labelledby={`works-${id}`} className="mt-16 first-of-type:mt-0">
                <h2 id={`works-${id}`} className="display mb-6 text-2xl font-bold text-foreground sm:text-3xl">
                  {title}
                </h2>
                <div className={cn('grid gap-5 sm:grid-cols-2', !main && 'lg:grid-cols-3')}>
                  {lead && <ProjectCard project={lead} layout="lead" shot={shotFor(lead)} className="sm:col-span-2" />}
                  {rest.map((project, i) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      layout={layout}
                      shot={shotFor(project)}
                      className={cn(endsAtText(rest, i) && 'h-auto self-start')}
                    />
                  ))}
                </div>
              </section>
            )
          })}
        </TabsContent>
      </Tabs>
    </Section>
  )
}
