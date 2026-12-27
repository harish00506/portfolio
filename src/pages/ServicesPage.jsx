/**
 * Why: A person or business that wants an app needs a page that is about them, not about my career.
 * What: /services: what I build, a project behind each, and what to write in a first message.
 * Result: One clear next step, an email that already holds the questions.
 * Changelog: 2026-12-26 - Created.
 *            2026-12-27 - The questions are one list instead of four boxes that looked like form fields, and
 *            on narrow screens the email button follows them.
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
        {/* The button comes after the questions, so a phone reader is not sent back up to it. On wide
            screens it returns to the left column, under the text. `grid-cols-1` and the wrapping label keep
            it all on a phone screen at 200% text. */}
        <div className="grid grid-cols-1 gap-8 break-words lg:grid-cols-[1fr_1.4fr] lg:grid-rows-[auto_1fr] lg:gap-x-16">
          <div>
            <h2 className="display text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              {enquiry.title}
            </h2>
            <p className="mt-4 max-w-[44ch] text-pretty leading-relaxed text-foreground">{enquiry.text}</p>
          </div>
          <ul className="list-disc space-y-4 rounded-lg bg-secondary py-6 pl-11 pr-6 text-lg leading-snug text-foreground marker:text-primary sm:py-8 sm:pl-[3.25rem] sm:pr-8 lg:row-span-2">
            {enquiry.questions.map((q) => (
              <li key={q} className="text-pretty pl-1">
                {q}
              </li>
            ))}
          </ul>
          <Button size="lg" className="h-auto min-h-12 w-full self-start whitespace-normal py-2 text-base sm:w-auto sm:justify-self-start" data-magnetic asChild>
            <a href={enquiry.href}>
              <Mail />
              {enquiry.label}
            </a>
          </Button>
        </div>
      </Section>
    </>
  )
}
