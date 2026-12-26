// Why:    prerender.mjs went past the 500-line limit again when share cards landed; the sitemap is
//         a self-contained responsibility (route list in, XML out) with its own git-dating logic.
// What:   sitemap.xml for the built routes, each with an honest <lastmod>.
// Result: `new Sitemap(data).render(routes)` returns the same XML prerender.mjs wrote inline.
// Changelog:
//   2026-11-29 - Moved out of scripts/prerender.mjs unchanged (byte-identical sitemap.xml).
import { execFileSync } from 'node:child_process'

// Every route renders from portfolio.js, so each one's date is the later of that file and its page.
const DATA_FILE = 'src/data/portfolio.js'
const JOURNAL_FILE = 'src/data/journal.js'

/**
 * The sitemap.
 *
 * <lastmod> used to be today's date on every URL, which told crawlers on every deploy that all the
 * pages had just changed. Google ignores a lastmod it cannot trust, so the claim bought nothing and
 * cost the signal. Each route now reports the last commit that touched the files it is built from.
 * On a shallow CI clone git may know only one commit, and in a tarball it may not be there at all;
 * either way this falls back to today rather than failing the build, because a missing date is a
 * worse sitemap than an imprecise one.
 *
 * Input (constructor): { root, abs, publishedEntries } - the repo root for git, the absolute-URL
 *     helper, and the published journal entries (whose own dates date their pages).
 */
export class Sitemap {
  constructor({ root, abs, publishedEntries }) {
    this.root = root
    this.abs = abs
    this.publishedEntries = publishedEntries
    this.today = new Date().toISOString().slice(0, 10)
  }

  /** Day of the last commit touching any of `paths`, or today. Input: repo-relative paths. Output: 'YYYY-MM-DD'. */
  lastCommitDate(paths) {
    try {
      const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...paths], {
        cwd: this.root,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim()
      return out ? out.slice(0, 10) : this.today
    } catch {
      return this.today
    }
  }

  /** The <lastmod> for one route. Input: route. Output: 'YYYY-MM-DD'. */
  lastmodFor(route) {
    if (route === '/') return this.lastCommitDate([DATA_FILE, 'src/pages/HomePage.jsx', 'src/components/Hero.jsx'])
    if (route === '/works') return this.lastCommitDate([DATA_FILE, 'src/pages/WorksPage.jsx'])
    if (route === '/services') return this.lastCommitDate(['src/data/services.js', 'src/pages/ServicesPage.jsx'])
    if (route === '/about') return this.lastCommitDate([DATA_FILE, 'src/pages/AboutPage.jsx'])
    if (route === '/rekhon') return this.lastCommitDate(['src/data/rekhon.js', 'src/pages/RekhonPage.jsx'])
    if (route === '/rekhon/docs')
      return this.lastCommitDate(['src/data/rekhonDocs.js', 'src/pages/RekhonDocsPage.jsx'])
    if (route === '/rekhon/design')
      return this.lastCommitDate(['src/data/rekhonDesign.js', 'src/pages/RekhonDesignPage.jsx'])
    if (route === '/journal') return this.lastCommitDate([JOURNAL_FILE, 'src/pages/JournalPage.jsx'])
    // A post's date is its own: it changes when the post does, not when any other entry in
    // journal.js is edited, which used to re-date every post at once.
    if (route.startsWith('/journal/')) return this.publishedEntries.find((e) => `/journal/${e.slug}` === route).date
    return this.lastCommitDate([DATA_FILE, 'src/pages/ProjectDetailPage.jsx'])
  }

  /** The whole file. Input: routes - every built route. Output: XML string. */
  render(routes) {
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) =>
      `  <url>\n    <loc>${this.abs(r)}</loc>\n    <lastmod>${this.lastmodFor(r)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${r === '/' ? '1.0' : r === '/rekhon' ? '0.9' : '0.8'}</priority>\n  </url>`,
  )
  .join('\n')}
</urlset>
`
  }
}
