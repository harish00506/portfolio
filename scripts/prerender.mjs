// Multi-route static pre-render (SSG). Runs after `vite build` (client) and
// `vite build --ssr` (server). For every route it:
//   1. Renders the React app for that URL to an HTML string.
//   2. Rewrites the <head> (title, description, canonical, OG/Twitter) per page.
//   3. Injects route-specific JSON-LD structured data.
//   4. Writes dist/<route>/index.html (real files → deep links + crawlers work).
// It also regenerates sitemap.xml, robots.txt and llms.txt from the route list and site.url,
// and emits dist/404.html (noindex, no canonical, no structured data).
//
// Changelog:
//   2026-11-29 - Sitemap and share-card selection moved to scripts/seo/ (output unchanged).
//   2026-11-29 - Per-page share cards (scripts/seo/shareCards.mjs): og:image, twitter:image and
//                their alt text follow the page, with the site card as the fallback.
//   2026-11-29 - Writes the journal RSS feed (scripts/seo/feed.mjs) and links it from every page head.
//   2026-11-29 - og:type per route (article / website / profile) with article:* tags on posts and
//                case studies; a journal post's <lastmod> is its own date.
//   2026-11-29 - JSON-LD builders moved to scripts/seo/structuredData.mjs (output unchanged).
//   2026-10-24 - llms.txt is generated here instead of being hand-maintained in public/, and the
//                build fails if a route it builds is not described (see the llms.txt gate below).
//   2026-09-12 - Meta patterns tolerate wrapped tags; the build fails if a description is not rewritten.
//   2026-10-01 - Sitemap <lastmod> follows the last commit per route instead of claiming today.
//   2026-09-12 - Search titles/descriptions come from portfolio.js (metaTitle / metaDescription) with a
//                length gate, BreadcrumbList on case studies, ProfilePage on /about, and a noindex 404.
import { showcase } from '../src/data/showcase.js'
import { screenshots } from '../src/data/screenshots.js'
import { readFile, writeFile, readdir, rm, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
import { ColourWorld } from '../src/lib/colourWorld.js'
import { StructuredData } from './seo/structuredData.mjs'
import { JournalFeed } from './seo/feed.mjs'
import { ShareCardLinker, MANIFEST } from './seo/shareCards.mjs'
import { Sitemap } from './seo/sitemap.mjs'

const root = path.resolve(fileURLToPath(import.meta.url), '../..')
const distDir = path.join(root, 'dist')
const templatePath = path.join(distDir, 'index.html')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')

const { render } = await import(pathToFileURL(ssrEntry).href)
const { site, profile, skills, projects, projectCategories, experience, education, worldFor } = await import(
  pathToFileURL(path.join(root, 'src', 'data', 'portfolio.js')).href
)
const { services } = await import(pathToFileURL(path.join(root, 'src', 'data', 'services.js')).href)
const { journalMeta, publishedEntries, plannedEntries } = await import(
  pathToFileURL(path.join(root, 'src', 'data', 'journal.js')).href
)
const { rekhon, rekhonCounted } = await import(
  pathToFileURL(path.join(root, 'src', 'data', 'rekhon.js')).href
)
const { docsMeta, allDocs, docTotals, docsSource } = await import(
  pathToFileURL(path.join(root, 'src', 'data', 'rekhonDocs.js')).href
)
const { llmsContent } = await import(pathToFileURL(path.join(root, 'src', 'data', 'llms.js')).href)
const { LlmsTxt } = await import(pathToFileURL(path.join(root, 'src', 'lib', 'llmsTxt.js')).href)
const { articleSections } = await import(
  pathToFileURL(path.join(root, 'src', 'data', 'rekhonArticle.js')).href
)
const { designMeta, designDocs, designTotals } = await import(
  pathToFileURL(path.join(root, 'src', 'data', 'rekhonDesign.js')).href
)

const template = await readFile(templatePath, 'utf8')

// Google truncates titles past ~60 characters and descriptions past ~160. A longer value is a data bug,
// so the build stops and names the route rather than shipping a cut-off search snippet.
const TITLE_MAX = 60
const DESCRIPTION_MAX = 160

// --- helpers --------------------------------------------------------------
const escapeAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escapeText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const abs = (route) => `${site.url}${route === '/' ? '/' : route}`

// --- shared JSON-LD builders ----------------------------------------------
// The schema.org builders live in scripts/seo/structuredData.mjs.
const sd = new StructuredData({
  site, profile, skills, projects, experience, education, journalMeta, rekhon, docsMeta, allDocs, designMeta, designDocs,
})

// --- per-route share cards ------------------------------------------------
// A page with its own card links /og/<key>-<hash>.png once `node scripts/make-share-cards.mjs` has
// drawn it; until then it falls back to the site card and is listed at the end of the build.
const cardLinker = new ShareCardLinker({ distDir, site, profile })
const shareImage = (route, card) => cardLinker.image(route, card)
const defaultImage = cardLinker.defaultImage

/** "25 Jul 2026" from '2026-07-25', for card labels. */
const cardDay = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

// --- per-route metadata + structured data ---------------------------------
function metaFor(route) {
  if (route === '/') {
    return {
      title: `${profile.name} | ${profile.title}`,
      description: profile.metaDescription,
      ogType: 'profile',
      ld: { '@context': 'https://schema.org', '@graph': [sd.person(), sd.website(), sd.projectList()] },
    }
  }
  if (route === '/works') {
    const areas = projectCategories.filter((c) => c !== 'All').join(', ')
    const image = shareImage(route, { title: `Projects by ${profile.name}`, label: `${projects.length} case studies: ${areas}` })
    return {
      image,
      title: `Projects by ${profile.name} | ${profile.title}`,
      description: `Case studies by ${profile.name} across ${areas}: each with its architecture, real code and results.`,
      ogType: 'website',
      ld: { '@context': 'https://schema.org', ...sd.projectList() },
    }
  }
  if (route === '/about') {
    return {
      title: `About ${profile.name} | ${profile.title}`,
      description: `${profile.name}, ${profile.title} in ${sd.locality}: skills, experience at ${experience[0].company} and education.`,
      ogType: 'profile',
      ld: { '@context': 'https://schema.org', '@type': 'ProfilePage', url: abs('/about'), mainEntity: sd.person() },
    }
  }
  if (route === '/services') {
    const image = shareImage(route, { title: services.title, label: 'Android apps, web tools, AI assistants and automation' })
    return {
      image,
      title: `${services.metaTitle} | ${profile.name}`,
      description: services.metaDescription,
      ogType: 'website',
      ld: { '@context': 'https://schema.org', '@graph': services.items.map((s) => sd.service(s)) },
    }
  }
  if (route === '/rekhon') {
    const image = shareImage(route, { title: rekhon.metaTitle, label: rekhon.kicker })
    return {
      image,
      title: `${rekhon.metaTitle} | ${profile.name}`,
      description: rekhon.metaDescription,
      ogType: 'website',
      ld: { '@context': 'https://schema.org', '@graph': [sd.app(), sd.faq(), sd.rekhonBreadcrumb()] },
    }
  }
  if (route === '/rekhon/docs') {
    const image = shareImage(route, { title: docsMeta.h1, label: docsMeta.kicker })
    return {
      image,
      title: `${docsMeta.metaTitle} | ${profile.name}`,
      description: docsMeta.metaDescription,
      ogType: 'website',
      ld: { '@context': 'https://schema.org', '@graph': [sd.docsCollection(), sd.rekhonChildBreadcrumb('Documents', '/rekhon/docs')] },
    }
  }
  if (route === '/rekhon/design') {
    const image = shareImage(route, { title: designMeta.h1, label: designMeta.kicker })
    return {
      image,
      title: `${designMeta.metaTitle} | ${profile.name}`,
      description: designMeta.metaDescription,
      ogType: 'website',
      ld: { '@context': 'https://schema.org', '@graph': [sd.designCollection(), sd.rekhonChildBreadcrumb('Design', '/rekhon/design')] },
    }
  }
  if (route === '/journal') {
    const image = shareImage(route, { title: journalMeta.title, label: `Notes from building Rekhon. ${journalMeta.cadenceLabel}` })
    return {
      image,
      title: `${journalMeta.title} | ${profile.name}`,
      description: `Dated notes from building Rekhon: the decisions, the trade-offs and the records behind them. ${journalMeta.cadenceLabel}.`,
      ogType: 'website',
      ld: {
        '@context': 'https://schema.org',
        '@graph': [{ ...sd.blog(), blogPost: publishedEntries.map((e) => sd.entry(e)) }],
      },
    }
  }
  if (route.startsWith('/journal/')) {
    const entrySlug = route.replace('/journal/', '')
    const e = publishedEntries.find((x) => x.slug === entrySlug)
    const image = shareImage(route, { title: e.title, label: `${journalMeta.title}, ${cardDay(e.date)}` })
    return {
      image,
      title: `${e.title} | ${profile.name}`,
      description: e.metaDescription ?? e.summary,
      ogType: 'article',
      article: { published: e.date, modified: e.date, section: journalMeta.title, tags: e.tags ?? [] },
      ld: { '@context': 'https://schema.org', '@graph': [{ ...sd.entry(e), image: image.url }, sd.entryBreadcrumb(e)] },
    }
  }
  // /works/:slug
  const slug = route.replace('/works/', '')
  const p = projects.find((x) => x.slug === slug)
  const image = shareImage(route, { title: p.metaTitle ?? p.name, label: `Case study: ${p.categories.join(', ')}` })
  return {
    image,
    title: `${p.metaTitle ?? p.name} | ${profile.name}`,
    description: p.metaDescription ?? p.blurb,
    ogType: 'article',
    article: { section: 'Case study', tags: p.tags },
    ld: { '@context': 'https://schema.org', '@graph': [{ ...sd.project(p), image: image.url }, sd.projectBreadcrumb(p)] },
  }
}

// Rewrite the template <head> for a given route and inject body + JSON-LD.
function buildHtml(route, appHtml) {
  const { title, description, ld, ogType, article, image = defaultImage } = metaFor(route)
  if (title.length > TITLE_MAX) {
    throw new Error(`prerender: title for ${route} is ${title.length} chars (max ${TITLE_MAX}): "${title}"`)
  }
  if (description.length > DESCRIPTION_MAX) {
    throw new Error(`prerender: description for ${route} is ${description.length} chars (max ${DESCRIPTION_MAX})`)
  }

  const url = abs(route)
  const jsonLd = `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`

  // `\s+` between attributes: index.html wraps long meta tags across lines, and the old single-space
  // patterns silently matched nothing, so every page shipped the home page's description.
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeText(title)}</title>`)
    .replace(
      /(<meta\s+name="description"\s+content=")[\s\S]*?("\s*\/>)/,
      `$1${escapeAttr(description)}$2`,
    )
    .replace(/(<link\s+rel="canonical"\s+href=")[\s\S]*?("\s*\/>)/, `$1${url}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[\s\S]*?("\s*\/>)/, `$1${escapeAttr(title)}$2`)
    .replace(
      /(<meta\s+property="og:description"\s+content=")[\s\S]*?("\s*\/>)/,
      `$1${escapeAttr(description)}$2`,
    )
    .replace(/(<meta\s+property="og:url"\s+content=")[\s\S]*?("\s*\/>)/, `$1${url}$2`)
    .replace(/(<meta\s+property="og:type"\s+content=")[\s\S]*?("\s*\/>)/, `$1${ogType}$2`)
    .replace(/(<meta\s+property="og:image"\s+content=")[\s\S]*?("\s*\/>)/, `$1${image.url}$2`)
    .replace(/(<meta\s+name="twitter:image"\s+content=")[\s\S]*?("\s*\/>)/, `$1${image.url}$2`)
    .replace(/(<meta\s+property="og:image:alt"\s+content=")[\s\S]*?("\s*\/>)/, `$1${escapeAttr(image.alt)}$2`)
    .replace(/(<meta\s+name="twitter:image:alt"\s+content=")[\s\S]*?("\s*\/>)/, `$1${escapeAttr(image.alt)}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[\s\S]*?("\s*\/>)/, `$1${escapeAttr(title)}$2`)
    .replace(
      /(<meta\s+name="twitter:description"\s+content=")[\s\S]*?("\s*\/>)/,
      `$1${escapeAttr(description)}$2`,
    )

  // Fail the build rather than ship a page whose meta tags quietly kept the template's copy.
  for (const tag of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
    const written = new RegExp(`<meta\\s+${tag}\\s+content="${escapeRegExp(escapeAttr(description))}"`)
    if (!written.test(html)) {
      throw new Error(`prerender: ${tag} was not rewritten for ${route}`)
    }
  }

  if (!html.includes(`<meta property="og:image" content="${image.url}"`)) {
    throw new Error(`prerender: og:image was not rewritten for ${route}`)
  }
  // og:type said "profile" on every page, journal posts included, until each route declared its own.
  if (!new RegExp(`<meta\\s+property="og:type"\\s+content="${ogType}"`).test(html)) {
    throw new Error(`prerender: og:type was not rewritten to "${ogType}" for ${route}`)
  }
  // article:* lets LinkedIn, Facebook and Slack show a post's date and topic on the share card.
  if (article) {
    const tags = [
      article.published && `<meta property="article:published_time" content="${article.published}" />`,
      article.modified && `<meta property="article:modified_time" content="${article.modified}" />`,
      `<meta property="article:author" content="${site.url}/about" />`,
      article.section && `<meta property="article:section" content="${escapeAttr(article.section)}" />`,
      ...article.tags.map((t) => `<meta property="article:tag" content="${escapeAttr(t)}" />`),
    ].filter(Boolean)
    html = html.replace(/(<meta\s+property="og:type"[^>]*\/>)/, `$1\n    ${tags.join('\n    ')}`)
  }

  if (!html.includes('<div id="root"></div>')) {
    throw new Error('prerender: could not find empty <div id="root"></div> in template')
  }
  // Feed auto-discovery on every page, so a reader or tool pointed at any URL finds the journal feed.
  const feedLink = `<link rel="alternate" type="application/rss+xml" title="${escapeAttr(`${journalMeta.title} | ${profile.name}`)}" href="${JournalFeed.PATH}" />`
  html = html
    // In the HTML itself, so a Rekhon page is green from its first paint and without JavaScript.
    .replace('<html lang', worldFor(route) ? `<html class="${ColourWorld.className(worldFor(route))}" lang` : '<html lang')
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
    .replace('</head>', `    ${feedLink}\n    ${jsonLd}\n  </head>`)
  return html
}

// Each route's rendered HTML, kept so the gates below can check what actually shipped rather than
// what the data says should have.
const renderedHtml = new Map()

async function writeRoute(route) {
  const html = buildHtml(route, render(route))
  renderedHtml.set(route, html)
  const outPath =
    route === '/'
      ? templatePath
      : path.join(distDir, route, 'index.html')
  await mkdir(path.dirname(outPath), { recursive: true })
  await writeFile(outPath, html, 'utf8')
}

// --- gates ----------------------------------------------------------------
// /rekhon/docs is the only page whose content is files rather than text, so a renamed or forgotten
// PDF would ship as a download button that 404s and nothing in the rendered HTML would show it.
// Vite has already copied public/ into dist/ by the time this runs, so the files are checkable.
const DOC_FIELDS = ['slug', 'title', 'href', 'pages', 'size', 'source', 'what', 'why', 'like', 'inside']
const docProblems = []
for (const d of allDocs) {
  for (const f of DOC_FIELDS) {
    if (d[f] === undefined || d[f] === '') docProblems.push(`${d.slug ?? '(no slug)'}: missing "${f}"`)
  }
  if (typeof d.pages !== 'number' || d.pages < 1) {
    docProblems.push(`${d.slug}: pages must be a positive number, got ${JSON.stringify(d.pages)}`)
  }
  if (d.href && !existsSync(path.join(distDir, d.href))) {
    docProblems.push(`${d.slug}: no file at dist${d.href} — copy it into public${d.href}`)
  }
}
// The article's pictures are the same class of risk as the PDFs: a renamed baseline would ship as
// a broken <img> and nothing in the rendered HTML would say so.
for (const sec of articleSections) {
  if (!sec.heading || !sec.body?.length) docProblems.push(`article ${sec.id}: missing heading or body`)
  if (sec.table && (!sec.table.head?.length || !sec.table.rows?.length)) {
    docProblems.push(`article ${sec.id}: table needs a head and at least one row`)
  }
  if (sec.table?.rows?.some((r) => r.length !== sec.table.head.length)) {
    docProblems.push(`article ${sec.id}: a table row does not match the number of columns`)
  }
  if (sec.flow && (!sec.flow.steps?.length || !sec.flow.outcomes?.length)) {
    docProblems.push(`article ${sec.id}: flow needs steps and outcomes`)
  }
  const f = sec.figure
  if (!f) continue
  if (!f.alt || !f.caption) docProblems.push(`article ${sec.id}: figure needs alt text and a caption`)
  if (!existsSync(path.join(distDir, f.src))) {
    docProblems.push(`article ${sec.id}: no image at dist${f.src} — copy it into public${f.src}`)
  }
}

for (const item of showcase.items) {
  if (!item.title || !item.caption || !item.width || !item.height) {
    docProblems.push(`showcase ${item.src}: needs title, caption, width and height`)
  }
  if (!existsSync(path.join(distDir, item.src))) {
    docProblems.push(`showcase: no image at dist${item.src}`)
  }
}

for (const [slug, shots] of Object.entries(screenshots)) {
  if (!projects.some((p) => p.slug === slug)) docProblems.push(`screenshots: no project "${slug}"`)
  for (const shot of shots) {
    if (!shot.caption || !shot.width || !shot.height) docProblems.push(`screenshot ${shot.src}: needs caption, width and height`)
    if (!existsSync(path.join(distDir, shot.src))) docProblems.push(`screenshots: no image at dist${shot.src}`)
  }
}

for (const d of designDocs) {
  for (const f of DOC_FIELDS) {
    if (d[f] === undefined || d[f] === '') docProblems.push(`design ${d.slug ?? '(no slug)'}: missing "${f}"`)
  }
  if (d.href && !existsSync(path.join(distDir, d.href))) {
    docProblems.push(`design ${d.slug}: no file at dist${d.href}`)
  }
}

const docSlugs = allDocs.map((d) => d.slug)
const duplicateSlugs = docSlugs.filter((x, i) => docSlugs.indexOf(x) !== i)
if (duplicateSlugs.length) docProblems.push(`duplicate doc slugs: ${[...new Set(duplicateSlugs)].join(', ')}`)
if (docsMeta.form.length !== 4) {
  // DocCard maps a label to a field by position, so a fifth label renders `undefined`.
  docProblems.push(`docsMeta.form has ${docsMeta.form.length} labels; DocCard renders exactly 4`)
}
if (docProblems.length) {
  throw new Error(`prerender: /rekhon/docs data is broken:\n  - ${docProblems.join('\n  - ')}`)
}

// A colour world's class name is built from data, so a CSS purge can drop it without any error: the page
// would then say it is in the world and look like the rest of the site.
const cssFiles = (await readdir(path.join(distDir, 'assets'))).filter((f) => f.endsWith('.css'))
const css = (await Promise.all(cssFiles.map((f) => readFile(path.join(distDir, 'assets', f), 'utf8')))).join('')
for (const { world } of projects.filter((p) => p.world)) {
  if (!css.includes(`.${ColourWorld.className(world)}{`)) {
    throw new Error(`prerender: the built CSS has no colours for .${ColourWorld.className(world)}`)
  }
}

// --- run ------------------------------------------------------------------
const routes = [
  '/',
  '/works',
  '/services',
  '/about',
  ...projects.map((p) => `/works/${p.slug}`),
  '/rekhon',
  '/rekhon/docs',
  '/rekhon/design',
  '/journal',
  // Only published entries get a page. A planned entry is listed on the index with its date and
  // has no body, so prerendering one would ship an empty page for a crawler to index.
  ...publishedEntries.map((e) => `/journal/${e.slug}`),
]

for (const route of routes) {
  await writeRoute(route)
  console.log(`  ✓ ${route}`)
}

// 404 page: render the catch-all route, then strip everything that would let a crawler index it as a
// copy of the home page (a canonical pointing at "/", index robots, and the home page's structured data).
const notFoundHtml = buildHtml('/', render('/__not_found__'))
  .replace(/<title>[\s\S]*?<\/title>/, `<title>Not found | ${escapeText(profile.name)}</title>`)
  .replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/>/, '<meta name="robots" content="noindex, follow" />')
  .replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/, '')
  .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
await writeFile(path.join(distDir, '404.html'), notFoundHtml, 'utf8')

// Regenerate sitemap.xml from the route list (scripts/seo/sitemap.mjs explains the <lastmod> rules).
const sitemap = new Sitemap({ root, abs, publishedEntries }).render(routes)
await writeFile(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8')

// Regenerate llms.txt from the data files, for the same reason the sitemap is generated: the
// hand-maintained copy in public/ drifted. It claimed nine case studies after the tenth shipped,
// quoted a page total typed from memory, and never listed a single journal entry page. The prose
// lives in src/data/llms.js; every figure below is read from the export the page renders from.
const { text: llmsTxt, routes: describedRoutes } = new LlmsTxt({
  site,
  profile,
  experience,
  projects,
  projectCategories,
  rekhon,
  rekhonCounted,
  docTotals,
  docsSource,
  designTotals,
  journalMeta,
  publishedEntries,
  plannedEntries,
  content: llmsContent,
}).render()

// The gate that stops it drifting again: the file and the route list must describe the same site.
// A new page nobody wrote a note for fails here, and so does a note for a page that no longer
// exists. Case studies and journal entries are derived, so in practice this fires on a new page
// type — which is exactly when a human has to decide what to say about it.
const undescribed = routes.filter((r) => !describedRoutes.includes(r))
const phantom = describedRoutes.filter((r) => !routes.includes(r))
if (undescribed.length || phantom.length) {
  const lines = [
    ...undescribed.map((r) => `${r} is built but not described — add it to llmsContent.pages in src/data/llms.js`),
    ...phantom.map((r) => `${r} is described but not built — remove it from src/data/llms.js`),
  ]
  throw new Error(`prerender: llms.txt does not match the route list:\n  - ${lines.join('\n  - ')}`)
}

await writeFile(path.join(distDir, 'llms.txt'), llmsTxt, 'utf8')

// The journal's RSS feed, from the same published entries the pages render.
const feed = new JournalFeed({ site, profile, journalMeta, entries: publishedEntries }).render()
await writeFile(path.join(distDir, JournalFeed.PATH), feed, 'utf8')

// The manifest make-share-cards.mjs draws from. A missing card is a warning, not a failure: the page
// still ships, with the site card, and the fix is one command away.
await writeFile(path.join(distDir, MANIFEST), `${JSON.stringify(cardLinker.cards, null, 2)}\n`, 'utf8')
if (cardLinker.missing.length) {
  console.warn(
    `prerender: ${cardLinker.missing.length} page(s) use the site share card because theirs is missing or stale:\n  ` +
      `${cardLinker.missing.join('\n  ')}\n  Run \`node scripts/make-share-cards.mjs\`, then rebuild.`,
  )
}

// `rekhonCounted` is the structured copy of figures that are also prose inside portfolio.js, which
// by §2 imports nothing and so cannot read them. This is what keeps the two in step: recount one
// and the build names the page that still states the old number.
const statedFigures = renderedHtml.get('/works/rekhon') ?? ''
const figureProblems = []
if (!statedFigures.includes(rekhonCounted.tests)) {
  figureProblems.push(`${rekhonCounted.tests} tests`)
}
if (!new RegExp(`\\b${rekhonCounted.adrs}\\b`).test(statedFigures)) {
  figureProblems.push(`${rekhonCounted.adrs} decision records`)
}
if (figureProblems.length) {
  throw new Error(
    `prerender: /works/rekhon does not state ${figureProblems.join(' or ')}, so rekhonCounted in ` +
      'src/data/rekhon.js and the case-study prose in src/data/portfolio.js disagree',
  )
}

// Regenerate robots.txt so its Sitemap: line follows site.url instead of being a
// second hardcoded copy of the domain that silently goes stale when the URL changes.
const robotsSrc = await readFile(path.join(root, 'public', 'robots.txt'), 'utf8')
const robots = robotsSrc.replace(/^Sitemap:.*$/m, `Sitemap: ${site.url}/sitemap.xml`)
await writeFile(path.join(distDir, 'robots.txt'), robots, 'utf8')

// Clean up the temporary SSR bundle.
await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true })

console.log(
  `✓ prerender: ${routes.length} routes + 404 + sitemap + llms.txt (${describedRoutes.length} described) written to dist/`,
)
