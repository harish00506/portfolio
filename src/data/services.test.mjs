// Why: the enquiry email is built from data and breaks silently: a lost question or a bad encoding still
//      opens an email, just a useless one.
// What: tests for services.js. Result: every service has proof, and the email carries every question.
// Changelog: 2026-12-26 - Created.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { profile } from './portfolio.js'
import { services } from './services.js'

test('every service links to at least one case study', () => {
  for (const { title, proof } of services.items) {
    assert.ok(proof.length > 0, title)
    for (const { name, to } of proof) assert.ok(name && to.startsWith('/works/'), title)
  }
})

test('the enquiry email goes to the profile address and holds every question', () => {
  const url = new URL(services.enquiry.href)
  assert.equal(url.pathname, profile.email)
  assert.equal(url.searchParams.get('subject'), 'Project enquiry')
  for (const q of services.enquiry.questions) assert.ok(url.searchParams.get('body').includes(q), q)
})
