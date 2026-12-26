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
]

// 44 px tall: the text alone was a 24 px target (Fitts's Law).
const navLinkClass =
  'flex min-h-11 items-center rounded-md px-3.5 text-[0.95rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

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
      className={`site-nav fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-background'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between">
        {/* No aria-label here: one that did not repeat the visible "HG" / "harish.g" made the
            accessible name disagree with the label a speech-input user would say (WCAG 2.5.3).
            The mark names the link; the hidden word supplies the destination. */}
        <Link to="/" className="group -m-1.5 flex items-center gap-2.5 rounded-md p-1.5">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-foreground font-display text-sm font-bold text-background transition-colors group-hover:bg-primary">
            HG
          </span>
          <span className="hidden font-display text-base font-semibold tracking-tight text-foreground sm:inline">
            harish<span className="text-primary">.</span>g
          </span>
          <span className="sr-only">Home</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = isActive(l.to, l.end)
            return (
              <li key={l.to}>
                <Link
                  to={l.to}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    navLinkClass,
                    active ? 'bg-foreground/[0.08] text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {l.label}
                </Link>
              </li>
            )
          })}
          <li>
            <Link
              to="/#contact"
              className={cn(navLinkClass, 'text-muted-foreground hover:text-foreground')}
            >
              Contact
            </Link>
          </li>
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button variant="outline" size="sm" asChild>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
              <FileText />
              Résumé
            </a>
          </Button>
        </div>

        {/* Mobile: the theme toggle sits beside the menu button so it is one tap away. */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="!size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader className="text-left">
                <SheetTitle className="font-display text-xl">
                  harish<span className="text-primary">.</span>g
                </SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
              </SheetHeader>

              <ul className="mt-8 flex flex-col px-1">
                {links.map((l) => {
                  const active = isActive(l.to, l.end)
                  return (
                    <li key={l.to}>
                      <SheetClose asChild>
                        <Link
                          to={l.to}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'flex items-baseline gap-3 py-3.5 text-base font-medium transition-colors',
                            active ? 'text-primary' : 'text-muted-foreground hover:text-primary',
                          )}
                        >
                          {l.label}
                        </Link>
                      </SheetClose>
                    </li>
                  )
                })}
                <li>
                  <SheetClose asChild>
                    <Link
                      to="/#contact"
                      className="flex items-baseline gap-3 py-3.5 text-base font-medium text-muted-foreground transition-colors hover:text-primary"
                    >
                      Contact
                    </Link>
                  </SheetClose>
                </li>
              </ul>

              <Button className="mt-6 w-full" asChild>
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
