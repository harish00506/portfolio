/**
 * Why: A reader comparing candidates needs the strongest work first, not ten equal cards.
 * What: /works: every project, in two groups (main, then smaller and earlier), with a category filter.
 * Result: The main projects read in full; the rest are there for anyone who wants depth.
 * Changelog: 2026-12-26 - Cards show a screenshot where the project has one.
 *            2026-12-26 - Two groups, and the copy moved to `worksPage` in portfolio.js.
 */
import { flushSync } from 'react-dom'
import { useMemo, useState } from 'react'
import Section from '../components/Section.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { viewTransitions } from '@/lib/viewTransition'
import { projects, projectCategories, worksPage } from '../data/portfolio.js'
import { screenshotsFor } from '../data/screenshots.js'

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

      <Tabs value={filter} onValueChange={changeFilter} className="mb-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-full overflow-x-auto">
            <TabsList>
              {projectCategories.map((cat) => (
                <TabsTrigger key={cat} value={cat}>
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          <span role="status" className="text-sm font-medium text-muted-foreground">
            {visible.length} {visible.length === 1 ? 'project' : 'projects'}
          </span>
        </div>
      </Tabs>

      {worksPage.groups.map(({ id, title, layout, includes }) => {
        const group = visible.filter(includes)
        if (!group.length) return null
        return (
          <section key={id} aria-labelledby={`works-${id}`} className="mt-16 first-of-type:mt-0">
            <h2 id={`works-${id}`} className="display mb-6 text-2xl font-bold text-foreground sm:text-3xl">
              {title}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.map((project) => (
                <ProjectCard key={project.slug} project={project} layout={layout} shot={screenshotsFor(project.slug)[0] ?? project.cover} />
              ))}
            </div>
          </section>
        )
      })}
    </Section>
  )
}
