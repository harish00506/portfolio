// Why: a flow is only easy to read when every step says what it does, briefly. One missing or long
//      sentence breaks the row it sits in, and nothing else would report it.
// What: tests for the `diagram` field in portfolio.js. Result: steps are named and explained all or none, and employer code stays off the site.
// Changelog: 2026-12-26 - Created.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { projects } from './portfolio.js'

const diagrams = projects.filter((p) => p.diagram).map((p) => ({ slug: p.slug, ...p.diagram }))

test('every step has a unique name and no source path', () => {
  for (const { slug, steps } of diagrams) {
    assert.equal(new Set(steps.map((s) => s.label)).size, steps.length, slug)
    for (const step of steps) assert.ok(step.label && !('detail' in step), `${slug}: ${step.label}`)
  }
})

test('a flow explains all of its steps or none, one short sentence each', () => {
  for (const { slug, steps } of diagrams) {
    const explained = steps.filter((s) => s.does)
    assert.ok([0, steps.length].includes(explained.length), slug)
    for (const { does } of explained) assert.ok(does.length <= 90 && does.endsWith('.'), `${slug}: ${does}`)
  }
})

test('code samples appear only for projects with public code', () => {
  for (const { slug, links, star } of projects) {
    if (star.action?.samples?.length) assert.ok(links.github, slug)
  }
})
