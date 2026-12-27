/**
 * Why: Every route shares the same shell: navigation, the page itself, and a way to get in touch.
 * What: The layout App.jsx renders around every page.
 * Result: Navbar, the matched page, and the Say Hello footer, plus the pointer label shared by every page.
 * Changelog: 2026-09-12 - Contact section and footer merged into SayHello. The #top anchor moved here from
 *            the home hero, so "Back to top" works on every page.
 *            2026-12-26 - Scroll handling moved to hooks/usePageTransition.js. `overflow-x-clip` instead
 *            of `-hidden`: hidden made this div a scroll container, which scroll timelines would track.
 *            2026-12-27 - A skip link, so keyboard users do not tab through the menu on every page.
 */
import { Outlet } from 'react-router-dom'
import { TooltipProvider } from '@/components/ui/tooltip'
import Navbar from './Navbar.jsx'
import CursorLabel from './CursorLabel.jsx'
import SayHello from './SayHello.jsx'
import { profile } from '../data/portfolio.js'

export default function Layout() {
  return (
    <TooltipProvider delayDuration={150}>
      <div id="top" className="relative flex min-h-screen flex-col overflow-x-clip bg-background">
        {/* First stop for the keyboard: past the navigation, straight to the page. Shown only on focus. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:font-semibold focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="relative flex-1 focus:outline-none">
          <Outlet />
        </main>
        <SayHello profile={profile} />
      </div>
      <CursorLabel />
    </TooltipProvider>
  )
}
