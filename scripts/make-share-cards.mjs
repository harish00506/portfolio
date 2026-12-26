// Why:    A page's share card has to show its own title in the site's own type, and the Python
//         og-image script can only use stand-in system fonts (Pillow cannot read the self-hosted
//         woff2 files). Headless Chrome renders the cards as HTML, with the real faces and palette.
// What:   Draws the per-page share cards the prerender asked for into public/og/, and deletes any
//         card no page uses any more.
// Result: public/og/<key>-<hash>.png, 1200x630, one per page in dist/share-cards.json. Commit them;
//         the next build links them.
// Usage:  npm run build && node scripts/make-share-cards.mjs && npm run build
//         Set CHROME_BIN if Chrome is not on the PATH as google-chrome / chromium.
// Changelog:
//   2026-12-26 - Rekhon's pages get green cards, the rest carmine.
//   2026-11-29 - Created.
import { readFile, writeFile, readdir, rm, mkdir, mkdtemp } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import os from 'node:os'
import path from 'node:path'
import { CARD_DIR, MANIFEST } from './seo/shareCards.mjs'

const root = path.resolve(fileURLToPath(import.meta.url), '../..')

// Light-theme tokens from src/index.css, as make-og-image.py mirrors them. A palette change means
// updating these too (CLAUDE.md §3).
const PALETTES = {
  site: { paper: '#fcfcfd', ink: '#121417', muted: '#5b6070', accent: '#b3223a' },
  rekhon: { paper: '#eef8f3', ink: '#101916', muted: '#465852', accent: '#0d5e46' },
}

/** Escapes text for HTML. Input: any value. Output: string. */
export function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/**
 * Title size that keeps a title inside three lines of the card.
 * Input: title - string. Output: px, 76 for short titles down to 52 for the longest.
 */
export function titleSize(title) {
  if (title.length <= 32) return 76
  if (title.length <= 52) return 66
  if (title.length <= 72) return 58
  return 52
}

/**
 * Renders share cards with headless Chrome.
 *
 * Input (constructor): { root } - the repository root; { site, profile, worldFor } - from portfolio.js.
 */
export class ShareCardRenderer {
  constructor({ root, site, profile, worldFor }) {
    this.root = root
    this.site = site
    this.profile = profile
    this.worldFor = worldFor
    this.outDir = path.join(root, 'public', CARD_DIR)
  }

  /** The Chrome binary: CHROME_BIN, else the first of the usual names on the PATH. Throws if none. */
  chrome() {
    const candidates = [process.env.CHROME_BIN, 'google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']
    for (const bin of candidates.filter(Boolean)) {
      try {
        execFileSync(bin, ['--version'], { stdio: 'ignore' })
        return bin
      } catch {
        // try the next name
      }
    }
    throw new Error('make-share-cards: no Chrome found; set CHROME_BIN to its path')
  }

  /**
   * The card as a standalone HTML page.
   * Input: card - { route, title, label }; the route picks the palette. Output: HTML string, fonts and photo loaded from public/.
   */
  html({ route, title, label }) {
    const palette = PALETTES[this.worldFor(route) ?? 'site']
    const asset = (p) => pathToFileURL(path.join(this.root, 'public', p)).href
    const domain = new URL(this.site.url).host.replace(/^www\./, '')
    return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: 'Bricolage Grotesque'; font-weight: 500 800; font-display: block; src: url('${asset('fonts/bricolage-grotesque-normal-latin.woff2')}') format('woff2'); }
@font-face { font-family: 'Atkinson Hyperlegible Next'; font-weight: 400 700; font-display: block; src: url('${asset('fonts/atkinson-hyperlegible-next-normal-latin.woff2')}') format('woff2'); }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body { background: ${palette.paper}; color: ${palette.ink}; padding: 72px 84px 64px; display: flex; flex-direction: column; justify-content: space-between; font-family: 'Atkinson Hyperlegible Next', sans-serif; }
h1 { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: ${titleSize(title)}px; line-height: 1.04; letter-spacing: -0.02em; max-width: 1000px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.label { margin-top: 26px; font-size: 30px; font-weight: 700; color: ${palette.accent}; }
.foot { display: flex; align-items: center; justify-content: space-between; }
.who { display: flex; align-items: center; gap: 22px; }
.who img { width: 84px; height: 84px; border-radius: 50%; object-fit: cover; }
.name { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 30px; }
.role { font-size: 24px; color: ${palette.muted}; margin-top: 2px; }
.domain { font-size: 26px; color: ${palette.muted}; }
</style></head><body>
<div><h1>${escapeHtml(title)}</h1><p class="label">${escapeHtml(label)}</p></div>
<div class="foot"><div class="who"><img src="${asset(this.profile.photo.replace(/^\//, ''))}" alt=""><div><p class="name">${escapeHtml(this.profile.name)}</p><p class="role">${escapeHtml(this.profile.title)}</p></div></div><p class="domain">${escapeHtml(domain)}</p></div>
</body></html>`
  }

  /**
   * Draws one card to its PNG. `--virtual-time-budget` lets the fonts load before the shot.
   * Input: chrome - binary; tmp - scratch dir; card - { file, title, label }. Output: the PNG path.
   */
  draw(chrome, tmp, card) {
    const htmlPath = path.join(tmp, `${path.basename(card.file, '.png')}.html`)
    const pngPath = path.join(this.root, 'public', card.file)
    return writeFile(htmlPath, this.html(card), 'utf8').then(() => {
      execFileSync(chrome, [
        '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
        '--window-size=1200,630', '--virtual-time-budget=3000', `--screenshot=${pngPath}`,
        pathToFileURL(htmlPath).href,
      ], { stdio: 'ignore' })
      return pngPath
    })
  }

  /**
   * Draws every missing card and removes the ones no page uses.
   * Input: cards - the manifest entries. Output: { drawn: string[], removed: string[] }.
   */
  async sync(cards) {
    await mkdir(this.outDir, { recursive: true })
    const wanted = new Set(cards.map((c) => path.basename(c.file)))
    const missing = cards.filter((c) => !existsSync(path.join(this.root, 'public', c.file)))
    const drawn = []
    if (missing.length) {
      const chrome = this.chrome()
      const tmp = await mkdtemp(path.join(os.tmpdir(), 'share-cards-'))
      for (const card of missing) drawn.push(await this.draw(chrome, tmp, card))
      await rm(tmp, { recursive: true, force: true })
    }
    const removed = []
    for (const name of await readdir(this.outDir)) {
      if (name.endsWith('.png') && !wanted.has(name)) {
        await rm(path.join(this.outDir, name))
        removed.push(name)
      }
    }
    return { drawn, removed }
  }
}

/** CLI entry: read the manifest the last build left, sync public/og/, report. */
async function main() {
  const manifestPath = path.join(root, 'dist', MANIFEST)
  if (!existsSync(manifestPath)) throw new Error('make-share-cards: dist/share-cards.json not found; run `npm run build` first')
  const cards = JSON.parse(await readFile(manifestPath, 'utf8'))
  const { site, profile, worldFor } = await import(pathToFileURL(path.join(root, 'src', 'data', 'portfolio.js')).href)
  const { drawn, removed } = await new ShareCardRenderer({ root, site, profile, worldFor }).sync(cards)
  console.log(`make-share-cards: ${drawn.length} drawn, ${removed.length} removed, ${cards.length - drawn.length} already current`)
  if (drawn.length || removed.length) console.log('Rebuild (npm run build) so the pages link the new cards, and commit public/og/.')
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main()
