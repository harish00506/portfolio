/**
 * Why: Visitors need the same way around the site on every page, and a theme switch that is always
 *      within reach.
 * What: Fixed top navigation: logo, page links, theme toggle, résumé link, and a sheet menu on phones.
 * Result: A navbar that turns solid once the page scrolls, highlights the current page after hydration,
 *         and puts the theme toggle beside the menu button on small screens.
 * Changelog: 2026-09-12 - Added ThemeToggle on desktop and mobile for the Switchboard dark mode.
 *            2026-11-29 - The logo link gives a 44 px hit area (the HG mark alone was 32 px).
 *            2026-12-26 - `site-nav` keeps the bar still while pages change beneath it.
 *            2026-12-26 - Links are 44 px targets and the current page is a filled tab, not an underline.
 *            2026-12-27 - The phone menu has padding, scrolls on short screens, marks the current page with the
 *            same filled tab, and opens in 300 ms (was 500). Icon buttons and Résumé are 44 px, the logo
 *            has the site's focus ring, and large text switches to the phone menu before links overflow.
 */
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { profile } from '../data/portfolio.js'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/works', label: 'Work' },
  { to: '/services', label: 'Services' },
  { to: '/journal', label: 'Journal' },
  { to: '/about', label: 'About' },
  { to: '/#contact', label: 'Contact' },
]

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/**
 * One look for a page link, so the bar and the phone menu mark the current page the same way.
 * Input:  active - whether the link is the current page. size - text size classes, and padding if tighter.
 * Output: class string. 44 px tall: the text alone was a 24 px target (Fitts's Law).
 */
const navLinkClass = (active, size) =>
  cn(
    'flex min-h-11 items-center rounded-md px-3.5 font-medium transition-colors',
    focusRing,
    size,
    active ? 'bg-foreground/[0.08] text-foreground' : 'text-muted-foreground hover:text-foreground',
  )

/*
 * The bar swaps to the phone menu at 48rem rather than `md` (768px). They are the same width at the default
 * text size, but a rem query also follows the reader's browser text size, where the full bar would not fit.
 */
const BAR_ONLY = 'hidden [@media(min-width:48rem)]:flex'
const PHONE_ONLY = 'flex [@media(min-width:48rem)]:hidden'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  // Gate active-link styling behind mount so the server-rendered HTML and the
  // first client render are identical. React Router's BrowserRouter location is
  // not resolved on the very first hydration render, so computing `isActive`
  // during SSR would set `aria-current` that the client omits → hydration
  // mismatch. With `mounted`, both render inactive first, then the highlight
  // appears after hydration (client-only, no mismatch).
  const [mounted, setMounted] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (to, end) =>
    mounted && (end ? pathname === to : pathname === to || pathname.startsWith(`${to}/`))

  return (
    <header
      className={`site-nav fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-background'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between">
        {/* No aria-label here: one that did not repeat the visible "HG" / "harish.g" made the
            accessible name disagree with the label a speech-input user would say (WCAG 2.5.3).
            The mark names the link; the hidden word supplies the destination. */}
        <Link to="/" className={cn('group -m-1.5 flex shrink-0 items-center gap-2.5 rounded-md p-1.5', focusRing)}>
          <span className="grid h-8 w-8 place-items-center rounded-md bg-foreground font-display text-sm font-bold text-background transition-colors group-hover:bg-primary">
            HG
          </span>
          <span className="hidden font-display text-base font-semibold tracking-[-0.01em] text-foreground sm:inline">
            harish<span className="text-primary">.</span>g
          </span>
          <span className="sr-only">Home</span>
        </Link>

        {/* Desktop links */}
        <ul className={cn(BAR_ONLY, 'items-center lg:gap-1')}>
          {links.map((l) => {
            const active = isActive(l.to, l.end)
            return (
              <li key={l.to}>
                <Link
                  to={l.to}
                  aria-current={active ? 'page' : undefined}
                  className={navLinkClass(active, 'px-2.5 text-[0.95rem] lg:px-3.5')}
                >
                  {l.label}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className={cn(BAR_ONLY, 'items-center gap-2')}>
          <ThemeToggle />
          <Button variant="outline" className="h-11 px-3 lg:px-4" asChild>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
              <FileText />
              Résumé
            </a>
          </Button>
        </div>

        {/* Mobile: the theme toggle sits beside the menu button so it is one tap away.
            The negative margin puts the menu icon, not its invisible box, on the page's right edge. */}
        <div className={cn(PHONE_ONLY, '-mr-3 items-center')}>
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-11 w-11" aria-label="Open menu">
                <Menu className="!size-5" />
              </Button>
            </SheetTrigger>
            {/* overflow-y-auto: a phone on its side is shorter than this list, and Résumé was cut off.
                Reduced motion fades the menu in place instead of sliding it. */}
            <SheetContent
              side="right"
              className="w-72 max-w-[85vw] roomy-close overflow-y-auto overscroll-contain border-l-0 bg-card px-5 pb-8 shadow-none ease-out data-[state=closed]:duration-200 data-[state=open]:duration-300 motion-reduce:data-[state=closed]:slide-out-to-right-0 motion-reduce:data-[state=open]:slide-in-from-right-0 motion-reduce:data-[state=closed]:fade-out-0 motion-reduce:data-[state=open]:fade-in-0"
            >
              <SheetHeader className="h-16 justify-center pr-10 text-left">
                <SheetTitle className="font-display text-xl">
                  harish<span className="text-primary">.</span>g
                </SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
              </SheetHeader>

              {/* Pulled out by the tab's own padding, so the words line up with the name above. */}
              <ul className="-mx-3.5 mt-4 flex flex-col gap-1">
                {links.map((l) => {
                  const active = isActive(l.to, l.end)
                  return (
                    <li key={l.to}>
                      <SheetClose asChild>
                        <Link
                          to={l.to}
                          aria-current={active ? 'page' : undefined}
                          className={navLinkClass(active, 'text-base')}
                        >
                          {l.label}
                        </Link>
                      </SheetClose>
                    </li>
                  )
                })}
              </ul>

              <Button className="mt-6 h-11 w-full" asChild>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                >
                  <FileText />
                  Résumé
                </a>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
