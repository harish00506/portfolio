import { ColourWorld } from '../lib/colourWorld.js'

/**
 * Shared section wrapper: anchor id, consistent padding and a display-type heading that names the
 * section.
 *
 * Input:  headingLevel - 1 when this section's title is the page's main heading (a page needs exactly
 *         one <h1> for search engines and screen readers), otherwise 2 (default). The look is the same.
 *         world - colour world of what the section shows, e.g. 'rekhon' (see lib/colourWorld.js).
 *         alt - tinted surface. band - dark block (see `.band` in index.css); use it sparingly.
 * Changelog: 2026-09-12 - Added headingLevel so /works and /about render a real <h1>.
 *            2026-10-31 - Dropped the hairline rule, the 01/02 index and the mono kicker above
 *            the title (taste-skill restyle): the heading alone names the section.
 *            2026-11-29 - Removed the scroll reveal, and with it the `Reveal`, `stagger` and
 *            `proseStagger` helpers. Blocks fading up as they scroll in is a stock template
 *            move; content is now simply there. It also retires the SSR `opacity:0` hazard
 *            that `data-reveal` existed to patch.
 *            2026-12-26 - Scroll motion is back at the owner's request, as CSS only (src/motion.css):
 *            the heading reveals and tinted sections open to full width. Nothing is hidden inline.
 *            2026-12-27 - Long words in a heading wrap, so enlarged text is not cut off on phones.
 */
export default function Section({ id, title, children, className = '', alt = false, band = false, world, headingLevel = 2 }) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2'
  const surface = band
    ? 'band section-surface bg-background text-foreground'
    : alt
      ? 'section-surface bg-secondary'
      : 'bg-background'
  return (
    <section id={id} className={`section ${surface} ${ColourWorld.className(world)} ${className}`}>
      <div className="container-x">
        {title && (
          <header className="reveal mb-10 sm:mb-16">
            <Heading className="section-title max-w-[16ch] text-balance break-words">{title}</Heading>
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
