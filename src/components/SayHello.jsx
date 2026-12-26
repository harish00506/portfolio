/**
 * Why: The end of every page should make getting in touch the obvious next step: one big, unmissable
 *      way to reach out, the way design portfolios sign off.
 * What: Site-wide footer with a "Say hello." call to action, the email address, profile links and a
 *       slim bottom bar.
 * Result: A contact block on every route, anchored at #contact for the navbar. It deliberately shows no
 *         phone number.
 * Changelog: 2026-09-12 - Created; replaces Contact.jsx and Footer.jsx.
 *            2026-11-29 - Dropped the arrow icons after the email address and "Back to top".
 *            2026-11-29 - "Back to top" and the email link are 44 px tall targets (were 20 and 28 px).
 *            2026-12-26 - Copy email button; the row's buttons are 44 px tall (were 40). The footer is a dark pine band.
 */
import { FileText, Github, Linkedin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CopyButton from './CopyButton.jsx'

/**
 * Contact footer.
 *
 * Input:  profile - { name, email, resumeUrl, contactNote, socials: { github, linkedin } }, as exported
 *         by src/data/portfolio.js.
 * Output: <footer id="contact">.
 */
export default function SayHello({ profile }) {
  const { name, email, resumeUrl, contactNote, socials } = profile
  const links = [
    { href: socials.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: socials.github, label: 'GitHub', Icon: Github },
    { href: resumeUrl, label: 'Résumé', Icon: FileText },
  ]

  return (
    <footer id="contact" className="band section-surface bg-background text-foreground">
      <div className="container-x py-20 sm:py-28">
        <h2 className="footer-headline display text-[clamp(4rem,18vw,15rem)] font-bold leading-[0.84] tracking-[-0.045em] text-foreground">
          Say hello<span className="text-primary">.</span>
        </h2>

        {contactNote && (
          <p className="mt-12 max-w-2xl text-lg leading-relaxed text-foreground sm:text-xl">{contactNote}</p>
        )}

        <a
          href={`mailto:${email}`}
          className="group mt-10 inline-flex min-h-11 max-w-full items-center gap-3 text-[clamp(1.15rem,4vw,2.25rem)] font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-[0.3em] transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          <span className="break-all">{email}</span>
        </a>

        <ul className="mt-10 flex flex-wrap gap-3">
          <li>
            <CopyButton text={email} label="Copy email" />
          </li>
          {links.map(({ href, label, Icon }) => (
            <li key={label}>
              <Button variant="outline" className="h-11" asChild>
                <a href={href} target="_blank" rel="noreferrer">
                  <Icon />
                  {label}
                </a>
              </Button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <p className="text-sm font-medium text-muted-foreground">
            © {new Date().getFullYear()} {name}
          </p>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
