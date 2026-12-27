/*
 * Why: The dates sat at the far right edge, about 600px from the role they belong to.
 * What: The /about work history, read from `experience` in portfolio.js.
 * Result: Dates in a left column, roles and bullets in the next, on the same grid as Skills above it.
 * Changelog: 2026-12-27 - Date column, company in the text colour (the accent means "can be clicked"),
 *            semibold role, bullets wrap without one-word last lines, header comment added.
 */
import Section from './Section.jsx'
import { experience } from '../data/portfolio.js'

/** The work history section. No input. No timeline rule: position and the date column give the order. */
export default function Experience() {
  return (
    <Section id="experience" title="Where I've worked" alt>
      <div className="space-y-14">
        {experience.map((job, i) => (
          // The role stays first in the markup so a screen reader hears what the dates are for.
          <div key={`${job.company}-${i}`} className="reveal grid grid-cols-1 gap-x-8 gap-y-1 md:grid-cols-[180px_1fr] md:items-baseline">
            <h3 className="display break-words text-2xl font-semibold text-foreground md:col-start-2">
              {job.role}{' '}
              {/* Kept together, so a phone never ends a line on a lone "at". */}
              <span className="inline-block max-w-full">
                <span className="text-muted-foreground">at</span> {job.company}
              </span>
            </h3>
            <p className="font-medium text-muted-foreground md:col-start-1 md:row-start-1">{job.period}</p>

            <ul role="list" className="mt-4 space-y-2.5 md:col-start-2">
              {job.bullets.map((b, bi) => (
                <li key={bi} className="flex max-w-[75ch] gap-3 text-foreground">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 flex-none bg-primary" />
                  <span className="min-w-0 text-pretty leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
