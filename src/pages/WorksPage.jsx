import { flushSync } from 'react-dom'
import { useMemo, useState } from 'react'
import Section from '../components/Section.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { viewTransitions } from '@/lib/viewTransition'
import { projects, projectCategories } from '../data/portfolio.js'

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
    <Section id="works" title="Everything I've built" className="pt-28 sm:pt-32" alt headingLevel={1}>
      {/* The index had no prose at all, which left the page with nothing describing what these
          projects are — for a reader skimming, or for a search engine deciding what it is about. */}
      <p className="mb-10 max-w-[70ch] text-lg leading-relaxed text-foreground">
        {projects.length} case studies, each with the problem it solved, the architecture behind it, code
        from the repository and what actually shipped. The work spans AI engineering — Gemini Live
        voice agents, RAG retrieval, tool-calling agents and output guardrails — alongside
        full-stack platforms in FastAPI, Spring Boot and React, machine-learning forecasting, and
        Android apps in Kotlin and Jetpack Compose.
      </p>

      {/* Filter tabs */}
      <div>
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
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} headingLevel={2} />
        ))}
      </div>
    </Section>
  )
}
