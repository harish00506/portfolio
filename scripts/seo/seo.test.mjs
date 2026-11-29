// Why:    The SEO modules write files no one reads by eye (feed.xml, JSON-LD); a wrong date or an
//         unescaped ampersand would ship silently. These pin their behaviour.
// What:   node:test suite for the scripts/seo modules and make-share-cards.mjs.
// Result: `npm test` passes.
// Changelog:
//   2026-11-29 - Created.
//   2026-11-29 - Share cards, sitemap and card renderer covered.
import test from 'node:test'
import assert from 'node:assert/strict'
import { JournalFeed, escapeXml, rfc822 } from './feed.mjs'
import { StructuredData } from './structuredData.mjs'
import { ShareCards, ShareCardLinker, CARD_DESIGN_VERSION } from './shareCards.mjs'
import { Sitemap } from './sitemap.mjs'
import { titleSize, escapeHtml } from '../make-share-cards.mjs'
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const site = { url: 'https://example.com', ogImage: '/og.png' }
const profile = {
  name: 'Test Person',
  title: 'Engineer',
  metaDescription: 'Builds things.',
  email: 'a@example.com',
  location: 'Bengaluru, India',
  socials: { github: 'https://github.com/test', linkedin: 'https://www.linkedin.com/' },
}
const journalMeta = { title: 'Journal', intro: 'Notes & records' }
const entries = [
  { slug: 'older', title: 'Older <one>', date: '2026-07-17', summary: 'First', tags: ['A'] },
  { slug: 'newer', title: 'Newer', date: '2026-08-24', summary: 'Second', metaDescription: 'Meta wins' },
]

test('escapeXml escapes all five specials', () => {
  assert.equal(escapeXml(`a & b < c > d " e ' f`), 'a &amp; b &lt; c &gt; d &quot; e &apos; f')
  assert.equal(escapeXml(42), '42')
})

test('rfc822 keeps the calendar day and rejects bad input', () => {
  assert.equal(rfc822('2026-07-25'), 'Sat, 25 Jul 2026 12:00:00 GMT')
  assert.throws(() => rfc822('25/07/2026'), /not a YYYY-MM-DD/)
})

test('feed lists entries newest first, escaped, with dates from the data', () => {
  const xml = new JournalFeed({ site, profile, journalMeta, entries }).render()
  assert.ok(xml.indexOf('/journal/newer') < xml.indexOf('/journal/older'))
  assert.match(xml, /<title>Older &lt;one&gt;<\/title>/)
  assert.match(xml, /<description>Notes &amp; records<\/description>/)
  assert.match(xml, /<description>Meta wins<\/description>/)
  assert.match(xml, /<lastBuildDate>Mon, 24 Aug 2026 12:00:00 GMT<\/lastBuildDate>/)
  assert.match(xml, /<atom:link href="https:\/\/example.com\/journal\/feed.xml" rel="self"/)
  assert.equal((xml.match(/<item>/g) ?? []).length, 2)
})

test('feed with no entries is still a valid channel without lastBuildDate', () => {
  const xml = new JournalFeed({ site, profile, journalMeta, entries: [] }).render()
  assert.doesNotMatch(xml, /lastBuildDate|<item>/)
  assert.match(xml, /<\/channel>\n<\/rss>/)
})

test('feed does not reorder the caller array', () => {
  const input = [...entries]
  new JournalFeed({ site, profile, journalMeta, entries: input })
  assert.equal(input[0].slug, 'older')
})

const sd = new StructuredData({
  site,
  profile,
  skills: [{ group: 'AI', items: ['RAG'] }],
  projects: [{ slug: 'p', name: 'P', tags: ['Go'], blurb: 'b', links: { github: 'https://github.com/t/p' } }],
  experience: [{ company: 'Co' }],
  education: { school: 'School' },
  journalMeta,
  rekhon: { name: 'R', faq: [], facts: [], repo: 'r' },
  docsMeta: { h1: 'D' },
  allDocs: [],
  designMeta: { h1: 'X' },
  designDocs: [],
})

test('every author points at the one Person @id', () => {
  const id = 'https://example.com/#person'
  assert.equal(sd.person()['@id'], id)
  assert.equal(sd.project(sd.projects[0]).author['@id'], id)
  assert.equal(sd.entry(entries[0]).author['@id'], id)
  assert.equal(sd.website().publisher['@id'], id)
})

test('person drops placeholder social URLs and splits the location', () => {
  const p = sd.person()
  assert.deepEqual(p.sameAs, ['https://github.com/test'])
  assert.equal(p.address.addressLocality, 'Bengaluru')
  assert.equal(p.address.addressCountry, 'India')
})

test('project carries codeRepository only when it has one', () => {
  assert.equal(sd.project(sd.projects[0]).codeRepository, 'https://github.com/t/p')
  assert.equal('codeRepository' in sd.project({ slug: 'q', name: 'Q', tags: [], blurb: 'b' }), false)
})

test('abs builds URLs without a trailing slash except the root', () => {
  assert.equal(sd.abs('/'), 'https://example.com/')
  assert.equal(sd.abs('/works'), 'https://example.com/works')
})

// --- share cards, sitemap, card renderer -------------------------------------------------------

test('card key flattens the route, hash is stable and follows the text', () => {
  assert.equal(ShareCards.keyFor('/works/rekhon'), 'works-rekhon')
  assert.equal(ShareCards.keyFor('/journal'), 'journal')
  const h = ShareCards.hashFor('T', 'L')
  assert.match(h, /^[0-9a-f]{8}$/)
  assert.equal(ShareCards.hashFor('T', 'L'), h)
  assert.notEqual(ShareCards.hashFor('T2', 'L'), h)
  assert.notEqual(ShareCards.hashFor('T', 'L2'), h)
  assert.equal(typeof CARD_DESIGN_VERSION, 'number')
  assert.equal(ShareCards.cardFor('/works/p', { title: 'T', label: 'L' }).file, `/og/works-p-${h}.png`)
})

test('linker falls back to the site card until the file exists, and records both cases', () => {
  const dist = mkdtempSync(path.join(os.tmpdir(), 'cards-'))
  const linker = new ShareCardLinker({ distDir: dist, site, profile })
  assert.deepEqual(linker.image('/', undefined), linker.defaultImage)
  const card = { title: 'Post', label: 'Journal' }
  assert.equal(linker.image('/journal/a', card).url, 'https://example.com/og.png')
  assert.deepEqual(linker.missing, ['/journal/a'])
  const { file } = ShareCards.cardFor('/journal/a', card)
  mkdirSync(path.join(dist, 'og'), { recursive: true })
  writeFileSync(path.join(dist, file), '')
  assert.deepEqual(linker.image('/journal/a', card), { url: `https://example.com${file}`, alt: 'Post' })
  assert.equal(linker.cards.length, 2)
})

test('sitemap dates a journal post by its own date and lists every route once', () => {
  const sm = new Sitemap({ root: '/nonexistent', abs: (r) => `https://example.com${r === '/' ? '/' : r}`, publishedEntries: entries })
  assert.equal(sm.lastmodFor('/journal/older'), '2026-07-17')
  assert.match(sm.lastCommitDate(['x']), /^\d{4}-\d{2}-\d{2}$/)
  const xml = sm.render(['/', '/journal/newer'])
  assert.equal((xml.match(/<url>/g) ?? []).length, 2)
  assert.match(xml, /<loc>https:\/\/example.com\/<\/loc>[\s\S]*?<priority>1.0<\/priority>/)
  assert.match(xml, /<loc>https:\/\/example.com\/journal\/newer<\/loc>\n    <lastmod>2026-08-24<\/lastmod>/)
})

test('card title size steps down with length; HTML is escaped', () => {
  assert.equal(titleSize('Short'), 76)
  assert.equal(titleSize('x'.repeat(32)), 76)
  assert.equal(titleSize('x'.repeat(33)), 66)
  assert.equal(titleSize('x'.repeat(60)), 58)
  assert.equal(titleSize('x'.repeat(90)), 52)
  assert.equal(escapeHtml('<a href="x">&</a>'), '&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;')
})
