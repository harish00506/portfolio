/*
 * Why: The page needs an introduction before the lists of tools and jobs.
 * What: The /about opening: profile text beside four facts.
 * Result: This page's <h1>, clear of the fixed navbar.
 * Changelog: 2026-12-27 - Top padding matches the other pages; it was flush with the navbar on phones.
 *            Paragraphs avoid one-word last lines. The facts moved to portfolio.js. Header comment added.
 */
import Section from './Section.jsx'
import { profile, profileFacts } from '../data/portfolio.js'

/**
 * Input: headingLevel - passed to Section; the About page sets 1 because this is its main heading.
 */
export default function About({ headingLevel = 2 }) {
  return (
    <Section id="about" title="A bit about me" className="pt-28 sm:pt-32" alt headingLevel={headingLevel}>
      <div className="grid gap-12 md:grid-cols-[1.7fr_1fr] md:gap-16">
        <div className="space-y-6">
          {profile.about.map((para, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? 'text-pretty text-xl leading-relaxed text-foreground sm:text-2xl sm:leading-relaxed'
                  : 'max-w-prose text-pretty text-lg leading-relaxed text-foreground'
              }
            >
              {para}
            </p>
          ))}
        </div>

        <div>
          <dl className="space-y-5">
            {profileFacts.map((item) => (
              <div key={item.k} className="flex flex-col gap-1">
                <dt className="text-sm font-medium text-muted-foreground">
                  {item.k}
                </dt>
                <dd className="text-lg font-semibold text-foreground">{item.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
