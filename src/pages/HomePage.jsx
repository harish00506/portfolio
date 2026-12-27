/*
 * Why: One page that shows the work first, then what it looks like, what is on offer and who built it.
 * What: Composes the home sections; names, projects and figures come from src/data/.
 * Result: Hero, selected work, gallery, services, then the experience and skills snapshot.
 * Changelog: 2026-12-27 - Snapshot: skills are a plain list instead of chips, and "Self-Employed" no longer
 *            splits across lines. Header comment added.
 */
import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Section from '../components/Section.jsx'
import MediaShowcase from '../components/MediaShowcase.jsx'
import ServiceList from '../components/ServiceList.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { SkillList } from '../components/Skills.jsx'
import { Button } from '@/components/ui/button'
import { experience, featuredProjects, skills, profile } from '../data/portfolio.js'
import { services } from '../data/services.js'
import { showcase } from '../data/showcase.js'

// A flat, de-duplicated set of headline skills for the snapshot.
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
          className="mt-10 text-link"
        >
          View all work
        </Link>
      </Section>

      {/* Proof straight after the claims: what one of those projects looks like in use. */}
      <Section id="on-screen" title={showcase.title} band world={showcase.world}>
        <MediaShowcase showcase={showcase} />
      </Section>

      {/* The other reader: somebody who wants something built, not somebody hiring. */}
      <Section id="services" title={services.title}>
        <p className="mb-10 max-w-[56ch] text-lg leading-relaxed text-foreground sm:text-xl">{services.intro}</p>
        <ServiceList items={services.items} proofLabel={services.proofLabel} />
        <Button size="lg" className="mt-10 h-auto min-h-12 w-full whitespace-normal py-2 text-base sm:w-auto" data-magnetic asChild>
          <a href={services.enquiry.href}>{services.enquiry.label}</a>
        </Button>
      </Section>

      {/* Snapshot: skills and about teaser, secondary content */}
      <Section id="snapshot" title="Experience and skills">
        <div className="reveal grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div>
            <p className="text-pretty text-xl leading-relaxed text-foreground sm:text-2xl sm:leading-relaxed">
              {profile.about[0]}
            </p>
            <Link
              to="/about"
              className="mt-7 text-link"
            >
              More about me
            </Link>
          </div>

          <div>
            <h3 className="display text-lg font-semibold text-foreground">Experience</h3>
            <ul role="list" className="mb-10 mt-4 space-y-4">
              {experience.map(({ role, company, period }) => (
                <li key={company} className="leading-snug">
                  <span className="block font-semibold text-foreground">
                    {role}, <span className="inline-block">{company}</span>
                  </span>
                  <span className="block text-muted-foreground">{period}</span>
                </li>
              ))}
            </ul>

            <h3 className="display text-lg font-semibold text-foreground">Core toolkit</h3>
            <SkillList items={skillPreview} className="mt-4" />
          </div>
        </div>
      </Section>
    </>
  )
}
