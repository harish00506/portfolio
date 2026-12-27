/*
 * Why: The degree had a card to itself, stretched to its neighbour's height and two thirds empty.
 * What: The /about education section, read from `education` in portfolio.js.
 * Result: One tile holding the degree and its highlights side by side; stacked on a phone.
 * Changelog: 2026-12-27 - Two cards became one, bullet squares centred on their line, semibold degree,
 *            header comment added.
 */
import Section from './Section.jsx'
import { Card } from '@/components/ui/card'
import { education } from '../data/portfolio.js'

/** The education section. No input. */
export default function Education() {
  return (
    <Section id="education" title="Academic background">
      <div className="reveal">
        <Card className="grid grid-cols-1 gap-8 rounded-lg border-0 bg-secondary p-7 sm:p-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <div className="min-w-0 break-words">
            <h3 className="display text-balance text-2xl font-semibold leading-snug text-foreground">
              {education.degree}
            </h3>
            <p className="mt-2 text-foreground">{education.school}</p>
          </div>

          <div className="min-w-0 break-words">
            {/* The line height is the degree's, so the two headings share a first line. */}
            <h3 className="display text-lg font-semibold text-foreground md:leading-[2.0625rem]">Highlights</h3>
            <ul role="list" className="mt-3 space-y-2.5">
              {education.achievements.map((a, i) => (
                <li key={i} className="flex gap-3 text-foreground">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 flex-none bg-primary" />
                  <span className="min-w-0 text-pretty leading-relaxed">{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>
    </Section>
  )
}
