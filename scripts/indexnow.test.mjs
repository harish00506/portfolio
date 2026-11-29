// Why:    The IndexNow script talks to an outside service, so its payload has to be right before it
//         is ever sent. These check it without sending anything (fetch is injected).
// What:   node:test suite for scripts/indexnow.mjs.
// Result: `npm test` passes.
// Changelog:
//   2026-11-29 - Created.
import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { IndexNowSubmission, ENDPOINT } from './indexnow.mjs'

const key = '0123456789abcdef0123456789abcdef'
const urls = ['https://www.example.com/', 'https://www.example.com/works']

test('payload names the host, the key and where the key file lives', () => {
  const s = new IndexNowSubmission({ siteUrl: 'https://www.example.com', key, urls })
  assert.deepEqual(s.payload(), {
    host: 'www.example.com',
    key,
    keyLocation: `https://www.example.com/${key}.txt`,
    urlList: urls,
  })
})

test('payload refuses an empty list and URLs on another host', () => {
  assert.throws(() => new IndexNowSubmission({ siteUrl: 'https://www.example.com', key, urls: [] }).payload(), /no URLs/)
  assert.throws(
    () => new IndexNowSubmission({ siteUrl: 'https://www.example.com', key, urls: ['https://example.com/'] }).payload(),
    /not on www.example.com/,
  )
})

test('sitemap locs are extracted in order', () => {
  const xml = '<urlset><url><loc>https://a.com/</loc></url><url><loc>https://a.com/x</loc></url></urlset>'
  assert.deepEqual(IndexNowSubmission.urlsFromSitemap(xml), ['https://a.com/', 'https://a.com/x'])
  assert.deepEqual(IndexNowSubmission.urlsFromSitemap('<urlset/>'), [])
})

test('findKey accepts only a key file whose content is its own name', async () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'indexnow-'))
  writeFileSync(path.join(dir, 'ffffffffffffffffffffffffffffffff.txt'), 'something else')
  await assert.rejects(IndexNowSubmission.findKey(dir), /no key file/)
  writeFileSync(path.join(dir, `${key}.txt`), `${key}\n`)
  assert.equal(await IndexNowSubmission.findKey(dir), key)
})

test('send posts JSON to the endpoint and treats 200 and 202 as accepted', async () => {
  const s = new IndexNowSubmission({ siteUrl: 'https://www.example.com', key, urls })
  const calls = []
  const fake = (status) => async (url, init) => {
    calls.push({ url, init })
    return { status }
  }
  assert.deepEqual(await s.send(fake(202)), { status: 202, ok: true })
  assert.deepEqual(await s.send(fake(200)), { status: 200, ok: true })
  assert.deepEqual(await s.send(fake(422)), { status: 422, ok: false })
  assert.equal(calls[0].url, ENDPOINT)
  assert.equal(calls[0].init.method, 'POST')
  assert.equal(JSON.parse(calls[0].init.body).urlList.length, 2)
})
