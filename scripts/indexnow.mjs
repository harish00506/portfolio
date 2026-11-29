// Why:    The IndexNow key has been published since October (public/<key>.txt, declared in robots.txt)
//         but nothing ever used it, so Bing, Yandex, Seznam and Naver still waited to discover
//         changes on their own schedule. Bing's index also feeds ChatGPT search and Copilot, so a
//         page Bing has not re-crawled is a page those answers describe from an old copy.
// What:   Submits every URL in the built sitemap to the shared IndexNow endpoint.
// Result: A dry run by default: prints the payload and sends nothing. With --send, one POST to
//         api.indexnow.org, which relays it to every participating engine.
// Usage:  npm run build && node scripts/indexnow.mjs          (dry run)
//         node scripts/indexnow.mjs --send                     (after the deploy is live)
// Changelog:
//   2026-11-29 - Created.
import { readFile, readdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(fileURLToPath(import.meta.url), '../..')
export const ENDPOINT = 'https://api.indexnow.org/indexnow'

/**
 * An IndexNow submission for this site.
 *
 * Input (constructor): { siteUrl, key, urls } - site.url, the published key, and the absolute URLs.
 */
export class IndexNowSubmission {
  constructor({ siteUrl, key, urls }) {
    this.siteUrl = siteUrl
    this.key = key
    this.urls = urls
  }

  /**
   * Finds the published key: a 32-hex-character file in public/ whose content is its own name.
   * Input: publicDir - path to public/. Output: the key string. Throws when there is none.
   */
  static async findKey(publicDir) {
    for (const name of await readdir(publicDir)) {
      const m = name.match(/^([0-9a-f]{32})\.txt$/)
      if (m && (await readFile(path.join(publicDir, name), 'utf8')).trim() === m[1]) return m[1]
    }
    throw new Error('indexnow: no key file (public/<32 hex>.txt containing its own name) found')
  }

  /** Every <loc> in a sitemap. Input: xml - sitemap.xml text. Output: string[]. */
  static urlsFromSitemap(xml) {
    return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  }

  /**
   * The JSON body IndexNow expects. Every URL must be on the key's host, so any other is refused.
   * Output: { host, key, keyLocation, urlList }. Throws on an empty list or a foreign URL.
   */
  payload() {
    const host = new URL(this.siteUrl).host
    if (!this.urls.length) throw new Error('indexnow: no URLs to submit')
    const foreign = this.urls.filter((u) => new URL(u).host !== host)
    if (foreign.length) throw new Error(`indexnow: URLs not on ${host}: ${foreign.join(', ')}`)
    return { host, key: this.key, keyLocation: `${this.siteUrl}/${this.key}.txt`, urlList: this.urls }
  }

  /**
   * Sends the submission. 200 and 202 both mean accepted.
   * Input: fetchImpl - fetch (injectable for tests). Output: { status, ok }.
   */
  async send(fetchImpl = fetch) {
    const res = await fetchImpl(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(this.payload()),
    })
    return { status: res.status, ok: res.status === 200 || res.status === 202 }
  }
}

/** CLI entry: build the submission from dist/sitemap.xml; print it, or send it with --send. */
async function main(argv) {
  const sitemapPath = path.join(root, 'dist', 'sitemap.xml')
  if (!existsSync(sitemapPath)) throw new Error('indexnow: dist/sitemap.xml not found; run `npm run build` first')
  const { site } = await import(pathToFileURL(path.join(root, 'src', 'data', 'portfolio.js')).href)
  const submission = new IndexNowSubmission({
    siteUrl: site.url,
    key: await IndexNowSubmission.findKey(path.join(root, 'public')),
    urls: IndexNowSubmission.urlsFromSitemap(await readFile(sitemapPath, 'utf8')),
  })
  const body = submission.payload()
  if (!argv.includes('--send')) {
    console.log(`indexnow: dry run, ${body.urlList.length} URLs for ${body.host}. Nothing sent; add --send once the deploy is live.`)
    console.log(JSON.stringify(body, null, 2))
    return
  }
  const { status, ok } = await submission.send()
  console.log(`indexnow: ${ok ? 'accepted' : 'refused'} (HTTP ${status}), ${body.urlList.length} URLs`)
  if (!ok) process.exitCode = 1
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main(process.argv.slice(2))
