// Why:    Every page shared the one og-image.png, so a link to a case study or a journal post on
//         LinkedIn, X, Slack or WhatsApp showed the same card as the home page and said nothing
//         about what the link was. A card per page, carrying its own title, is what makes a shared
//         link worth clicking.
// What:   Decides each page's share card: its file name (content-hashed from the title and label).
//         Shared by prerender.mjs (which links the card) and make-share-cards.mjs (which renders it).
// Result: `ShareCards.cardFor(route, card)` returns { route, file, title, label }; the prerender
//         links `file` when it exists and falls back to the default card when it does not.
// Changelog:
//   2026-11-29 - Created.
//   2026-11-29 - ShareCardLinker moved in from prerender.mjs (unchanged output).
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import path from 'node:path'

// Bump when the card design changes, so every card's hash changes and the generator redraws them.
export const CARD_DESIGN_VERSION = 2

// Where the cards are served from, and the manifest the prerender leaves for the generator.
export const CARD_DIR = '/og'
export const MANIFEST = 'share-cards.json'

/**
 * Share-card naming.
 *
 * Why a content hash in the name: a card whose title changed must get a new URL, both so the
 *     build can tell it is stale and because LinkedIn and X cache a card by URL for weeks.
 */
export class ShareCards {
  /**
   * File key for a route: its path with '/' as '-', e.g. '/works/rekhon' -> 'works-rekhon'.
   * Input: route - a site route other than '/'. Output: string.
   */
  static keyFor(route) {
    return route.replace(/^\/+|\/+$/g, '').replace(/\//g, '-')
  }

  /**
   * Eight hex characters identifying a card's content and design.
   * Input: title, label - the text drawn on the card. Output: string.
   */
  static hashFor(title, label) {
    return createHash('sha1').update(`${CARD_DESIGN_VERSION}\n${title}\n${label}`).digest('hex').slice(0, 8)
  }

  /**
   * The card a route should have.
   * Input: route - the page's route; card - { title, label }.
   * Output: { route, file, title, label }, `file` a site path such as '/og/works-rekhon-1a2b3c4d.png'.
   */
  static cardFor(route, { title, label }) {
    const file = `${CARD_DIR}/${ShareCards.keyFor(route)}-${ShareCards.hashFor(title, label)}.png`
    return { route, file, title, label }
  }
}

/**
 * Picks each page's share image during a build and remembers what it asked for.
 *
 * Why a class: the prerender asks once per route, and the build needs the whole list afterwards
 *     (for the manifest and the "missing cards" report).
 * Input (constructor): { distDir, site, profile } - the build output folder and the site's data.
 */
export class ShareCardLinker {
  constructor({ distDir, site, profile }) {
    this.distDir = distDir
    this.site = site
    this.cards = []
    this.missing = []
    this.defaultImage = { url: `${site.url}${site.ogImage}`, alt: `${profile.name}, ${profile.title}` }
  }

  /**
   * The share image for a route, recording the card it should have.
   * Input: route; card - { title, label } or undefined for routes that keep the site card.
   * Output: { url, alt } for og:image / twitter:image and the JSON-LD `image`.
   */
  image(route, card) {
    if (!card) return this.defaultImage
    const c = ShareCards.cardFor(route, card)
    this.cards.push(c)
    if (!existsSync(path.join(this.distDir, c.file))) {
      this.missing.push(route)
      return this.defaultImage
    }
    return { url: `${this.site.url}${c.file}`, alt: card.title }
  }
}
