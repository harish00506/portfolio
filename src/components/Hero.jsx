/**
 * Why: The first screen has to say who this is, what they build and what to do next, in large type,
 *      before anything else loads.
 * What: Home-page masthead: name, title, one plain sentence, the two actions, the contact links and
 *       the portrait with the current role as its caption (a small row on narrow screens).
 * Result: A server-rendered hero that animates in with CSS (no JS needed to become visible).
 * Changelog: 2026-10-31 - Taste-skill restyle: removed the glow blobs, the pinging "open to roles"
 *            eyebrow, the corner ticks and the frosted caption; the photo is larger, square-cornered
 *            and captioned in plain text; availability moved into the contact row.
 *            2026-11-29 - No arrow icon on the primary button.
 *            2026-11-29 - Contact icons give a 44 px hit area (was 36) and sit 24 px apart, so the
 *            larger areas do not overlap.
 *            2026-12-26 - A second way in, for clients, beside the line for employers.
 *            2026-12-26 - Parallax on the name and portrait, magnetic buttons (src/motion.css).
 *            2026-12-26 - Pine Switchroom: the name spans the page, the pitch and portrait sit under it,
 *            and three linked figures close the first screen.
 *            2026-12-27 - Nothing is cut off at 200% text size; the portrait and current role also show
 *            below lg; the entrance steps by 50 ms; the figures fit a 900 px high screen; the name comes
 *            from portfolio.js.
 */
import { FileText, Github, Linkedin, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import ProofStrip from './ProofStrip.jsx'
import { profile, experience, homeProof } from '../data/portfolio.js'

const now = experience[0]

// The entrance itself is the `.rise` class in index.css; only the stagger differs per element,
// so this carries the delay alone and each element keeps `rise` in its own className.
const riseDelay = (delay) => ({ style: { animationDelay: `${delay}s` } })

// The primitive's fixed height and no-wrap label cut the text off on a phone at 200% text size.
const actionClass = 'h-auto min-h-12 w-full whitespace-normal px-4 py-2 text-base sm:w-auto sm:px-8'

const contactLinks = [
  { href: profile.socials.github, icon: Github, label: 'GitHub' },
  { href: profile.socials.linkedin, icon: Linkedin, label: 'LinkedIn' },
  { href: `mailto:${profile.email}`, icon: Mail, label: 'Email' },
]

export default function Hero() {
  return (
    <section className="relative pb-16 pt-20 sm:pb-24">
      <div className="container-x">
        {/* Parallax sits on a wrapper: the h1's own transform belongs to `rise`. The 26vw cap only acts
            when the reader enlarges text: the one-line name would otherwise run off a phone. */}
        <div className="hero-layer" style={{ '--drift': '-3rem' }}>
          <h1
            {...riseDelay(0)}
            className="display rise -ml-[0.04em] whitespace-nowrap text-[min(26vw,clamp(4.5rem,22vw,17rem))] font-bold leading-[0.86] tracking-[-0.05em] text-foreground"
          >
            {profile.name}
          </h1>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p
              {...riseDelay(0.05)}
              className="display rise text-balance text-[clamp(1.75rem,4.5vw,3.25rem)] font-semibold leading-[1.02] text-primary"
            >
              {profile.title}
            </p>

            <p {...riseDelay(0.1)} className="rise mt-5 max-w-[36rem] text-pretty text-lg leading-relaxed text-foreground sm:text-xl">
              {profile.tagline}
            </p>

            <div {...riseDelay(0.15)} className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button size="lg" className={actionClass} data-magnetic asChild>
                <a href="#projects">View selected work</a>
              </Button>
              <Button size="lg" variant="outline" className={actionClass} data-magnetic asChild>
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                  <FileText />
                  Download résumé
                </a>
              </Button>
            </div>

            <div {...riseDelay(0.2)} className="rise mt-7 flex flex-wrap items-center gap-x-6 gap-y-5">
              <p className="mr-2 basis-full text-base text-muted-foreground sm:basis-auto">{profile.availability}{' '}
                <Link
                  to="/services"
                  className="inline-block rounded-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {profile.clientPrompt}
                </Link>
              </p>
              {contactLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={label}
                  className="-m-3 rounded-sm p-3 text-foreground transition-[color,transform] duration-150 ease-out hover:text-primary motion-safe:active:scale-95 motion-safe:[@media(hover:hover)]:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>

          {/* The portrait, with the current role as a plain caption. Below lg it is one short row, and does
              not drift: beside a 64 px photo that only reads as uneven spacing. */}
          <div className="hero-layer w-full [--drift:0rem] lg:max-w-[21rem] lg:justify-self-end lg:[--drift:1.5rem]">
            <figure {...riseDelay(0.15)} className="rise-scale flex flex-wrap items-center gap-4 lg:block">
              <div className="w-16 shrink-0 overflow-clip rounded-lg lg:w-auto">
                <img
                  src={profile.photo}
                  alt={profile.name}
                  width={520}
                  height={540}
                  fetchpriority="high"
                  decoding="async"
                  className="hero-photo aspect-square w-full bg-secondary object-cover"
                />
              </div>
              <figcaption className="min-w-0 flex-1 basis-40 text-base text-muted-foreground lg:mt-4">
                Now <span className="font-semibold text-foreground">{now.role}</span> at{' '}
                <span className="font-semibold text-foreground">{now.company}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div {...riseDelay(0.25)} className="rise mt-8">
          <ProofStrip items={homeProof} />
        </div>
      </div>
    </section>
  )
}
