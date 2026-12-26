// Why: a card or case study with a missing picture looks broken, and only on the live site.
// What: tests for screenshots.js. Result: every picture exists, belongs to a project and has a caption.
// Changelog: 2026-12-26 - Created.
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { projects } from './portfolio.js'
import { screenshots, screenshotsFor } from './screenshots.js'

test('every screenshot belongs to a project and its file is in public/', () => {
  for (const [slug, shots] of Object.entries(screenshots)) {
    assert.ok(projects.some((p) => p.slug === slug), slug)
    for (const { src, caption, width, height } of shots) {
      assert.ok(src.startsWith(`/projects/${slug}/`), src)
      assert.ok(existsSync(new URL(`../../public${src}`, import.meta.url)), src)
      assert.ok(caption && width > 0 && height > 0, src)
    }
  }
})

test('a project with no pictures gives an empty list', () => {
  assert.deepEqual(screenshotsFor('no-such-project'), [])
})
