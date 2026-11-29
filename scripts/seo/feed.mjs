// Why:    The journal publishes weekly, but the only way to hear about a new entry was to come back
//         and look. A feed lets readers, aggregators and AI tools that watch feeds pick each entry
//         up the day it lands, which is reach the site gets for free once the file exists.
// What:   An RSS 2.0 feed of the published journal entries, newest first.
// Result: `new JournalFeed(data).render()` returns the XML for dist/journal/feed.xml. Every date in
//         it comes from the entries, never from the build clock, so rebuilding changes nothing.
// Changelog:
//   2026-11-29 - Created.

/** Escapes the five XML special characters. Input: any value. Output: string safe in text/attrs. */
export function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/**
 * An ISO day as the RFC 822 date RSS requires, at midday UTC so no timezone shifts it a day.
 * Input: iso - 'YYYY-MM-DD'. Output: e.g. 'Sat, 25 Jul 2026 12:00:00 GMT'. Throws on a bad date.
 */
export function rfc822(iso) {
  const d = new Date(`${iso}T12:00:00Z`)
  if (Number.isNaN(d.getTime())) throw new Error(`feed: "${iso}" is not a YYYY-MM-DD date`)
  return d.toUTCString()
}

/**
 * The journal's RSS feed.
 *
 * Input (constructor): { site, profile, journalMeta, entries } - site.url, the owner's name, the
 *     journal's title and intro, and the published entries ({ slug, title, date, summary, tags }).
 */
export class JournalFeed {
  /** Path the feed is served at, relative to the site root. Used by the head link too. */
  static PATH = '/journal/feed.xml'

  constructor({ site, profile, journalMeta, entries }) {
    this.site = site
    this.profile = profile
    this.journalMeta = journalMeta
    this.entries = [...entries].sort((a, b) => b.date.localeCompare(a.date))
  }

  /** One <item>. Input: e - a published entry. Output: XML string. */
  item(e) {
    const url = `${this.site.url}/journal/${e.slug}`
    const categories = (e.tags ?? []).map((t) => `      <category>${escapeXml(t)}</category>`)
    return [
      '    <item>',
      `      <title>${escapeXml(e.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${rfc822(e.date)}</pubDate>`,
      `      <dc:creator>${escapeXml(this.profile.name)}</dc:creator>`,
      `      <description>${escapeXml(e.metaDescription ?? e.summary)}</description>`,
      ...categories,
      '    </item>',
    ].join('\n')
  }

  /**
   * The whole feed. `lastBuildDate` is the newest entry's date, so the file only changes when an
   * entry does.
   * Output: XML string.
   */
  render() {
    const { site, profile, journalMeta, entries } = this
    const newest = entries[0]?.date
    return [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
      '  <channel>',
      `    <title>${escapeXml(`${journalMeta.title} | ${profile.name}`)}</title>`,
      `    <link>${site.url}/journal</link>`,
      `    <atom:link href="${site.url}${JournalFeed.PATH}" rel="self" type="application/rss+xml" />`,
      `    <description>${escapeXml(journalMeta.intro)}</description>`,
      '    <language>en-IN</language>',
      ...(newest ? [`    <lastBuildDate>${rfc822(newest)}</lastBuildDate>`] : []),
      ...entries.map((e) => this.item(e)),
      '  </channel>',
      '</rss>',
      '',
    ].join('\n')
  }
}
