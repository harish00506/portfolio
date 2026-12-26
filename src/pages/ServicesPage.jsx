/**
 * Why: A person or business that wants an app needs a page that is about them, not about my career.
 * What: /services: what I build, a project behind each, and what to write in a first message.
 * Result: One clear next step, an email that already holds the questions.
 * Changelog: 2026-12-26 - Created.
 */
import { Mail } from 'lucide-react'
import Section from '../components/Section.jsx'
import ServiceList from '../components/ServiceList.jsx'
import { Button } from '@/components/ui/button'
import { services } from '../data/services.js'

export default function ServicesPage() {
  const { title, intro, items, proofLabel, enquiry } = services
  return (
    <>
      <Section id="services" title={title} className="pb-0 pt-28 sm:pb-0 sm:pt-32 lg:pb-0" headingLevel={1}>
        <p className="mb-10 max-w-[56ch] text-lg leading-relaxed text-foreground sm:text-xl">{intro}</p>
        <ServiceList items={items} proofLabel={proofLabel} headingLevel={2} />
      </Section>

      <Section id="enquiry">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="display text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              {enquiry.title}
            </h2>
            <p className="mt-4 max-w-[44ch] leading-relaxed text-foreground">{enquiry.text}</p>
            <Button size="lg" className="mt-8 h-12 w-full text-base sm:w-auto" data-magnetic asChild>
              <a href={enquiry.href}>
                <Mail />
                {enquiry.label}
              </a>
            </Button>
          </div>
          <ul className="space-y-3">
            {enquiry.questions.map((q) => (
              <li key={q} className="rounded-lg bg-secondary px-6 py-5 text-lg leading-snug text-foreground">
                {q}
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  )
}
