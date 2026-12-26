import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Section from '../components/Section.jsx'
import MediaShowcase from '../components/MediaShowcase.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { Badge } from '@/components/ui/badge'
import { featuredProjects, skills, profile } from '../data/portfolio.js'
import { showcase } from '../data/showcase.js'

// A flat, de-duplicated set of headline skills for the snapshot row.
const skillPreview = [
  ...skills.find((g) => g.group === 'AI / ML').items,
  'Spring Boot',
  'FastAPI',
  'React',
  'Neo4j',
  'Docker',
]

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Selected work: the featured projects, projects-first ordering */}
      <Section id="projects" title="Selected work" alt>
        <div className="reveal-grid grid gap-5 sm:grid-cols-2">
          {featuredProjects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              // One project leads at full width (Von Restorff); the rest pair up beneath it.
              layout={i === 0 ? 'lead' : 'compact'}
              className={i === 0 ? 'sm:col-span-2' : ''}
            />
          ))}
        </div>

        <Link
          to="/works"
          className="mt-10 inline-flex min-h-11 items-center text-base font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-[6px] transition-colors hover:text-primary"
        >
          View all work
        </Link>
      </Section>

      {/* Proof straight after the claims: what one of those projects looks like in use. */}
      <Section id="on-screen" title={showcase.title} band world={showcase.world}>
        <MediaShowcase showcase={showcase} />
      </Section>

      {/* Snapshot: skills and about teaser, secondary content */}
      <Section id="snapshot" title="About me">
        <div className="reveal grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div>
            <p className="text-xl leading-relaxed text-foreground sm:text-2xl sm:leading-relaxed">
              {profile.about[0]}
            </p>
            <Link
              to="/about"
              className="mt-7 inline-flex min-h-11 items-center text-base font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-[6px] transition-colors hover:text-primary"
            >
              More about me
            </Link>
          </div>

          <div>
            <h3 className="display text-lg font-semibold text-foreground">
              Core toolkit
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {skillPreview.map((s) => (
                <Badge key={s} variant="secondary" className="px-3 py-1 text-sm font-medium">
                  {s}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
