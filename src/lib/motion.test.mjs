/**
 * Why: The motion helpers fail silently: a missed cleanup leaves an element shifted or a page stuck
 *      mid-transition, and no build step notices.
 * What: Tests for ViewTransitions and PointerEffects against small fakes, without a browser.
 * Result: The guards, the clean-up and the geometry are pinned.
 * Changelog: 2026-12-26 - Created.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PointerEffects } from './pointerEffects.js'
import { ViewTransitions } from './viewTransition.js'

/** A stand-in element. Input: morph - its data-morph value. */
const element = (morph) => ({ dataset: { morph }, style: { viewTransitionName: '' } })

/** A stand-in document whose transitions finish when `finish` is called. */
function fakeDocument(elements = []) {
  const doc = { elements, documentElement: { dataset: {} }, querySelectorAll: () => doc.elements }
  doc.startViewTransition = (callback) => {
    callback()
    let finish
    const finished = new Promise((resolve) => { finish = resolve })
    doc.finish = async () => { finish(); await finished; await new Promise(setImmediate) }
    return { ready: Promise.reject(new Error('skipped')), finished }
  }
  return doc
}

test('the update runs without a transition when the API is missing or motion is reduced', () => {
  for (const [doc, reduced] of [[{ documentElement: { dataset: {} } }, false], [fakeDocument(), true]]) {
    let updates = 0
    new ViewTransitions(doc, () => reduced).run(() => { updates += 1 }, { kind: 'page' })
    assert.equal(updates, 1)
    assert.deepEqual(doc.documentElement.dataset, {})
  }
})

test('a morph name moves from the old element to the new one and is then cleared', async () => {
  const card = element('/works/a')
  const heading = element('/works/a')
  const doc = fakeDocument([element('/works/b'), card])
  new ViewTransitions(doc, () => false).run(() => { doc.elements = [heading] }, {
    kind: 'page',
    morphIds: ['/works/a', '/works'],
  })
  assert.equal(card.style.viewTransitionName, '')
  assert.equal(heading.style.viewTransitionName, 'morph')
  assert.equal(doc.documentElement.dataset.transition, 'page')
  await doc.finish()
  assert.equal(heading.style.viewTransitionName, '')
  assert.equal(doc.documentElement.dataset.transition, undefined)
  assert.equal(doc.documentElement.dataset.navigated, 'true')
})

test('an element with no partner on the new page leaves nothing named', () => {
  const card = element('/works/a')
  const doc = fakeDocument([card])
  new ViewTransitions(doc, () => false).run(() => { doc.elements = [] }, { kind: 'page', morphIds: ['/works/a'] })
  assert.equal(card.style.viewTransitionName, '')
})

test('a magnetic element follows the pointer but never by more than six pixels', () => {
  const center = { x: 100, y: 100 }
  assert.deepEqual(PointerEffects.magnetOffset(center, center), { x: 0, y: 0 })
  assert.deepEqual(PointerEffects.magnetOffset(center, { x: 110, y: 90 }), { x: 1.7999999999999998, y: -1.7999999999999998 })
  assert.deepEqual(PointerEffects.magnetOffset(center, { x: 900, y: -900 }), { x: 6, y: -6 })
})

test('the pointer label flips to the left at the right edge of the window', () => {
  assert.deepEqual(PointerEffects.labelPosition({ x: 100, y: 50 }, 120, 1000), { x: 118, y: 68 })
  assert.deepEqual(PointerEffects.labelPosition({ x: 950, y: 50 }, 120, 1000), { x: 812, y: 68 })
})

test('leaving a magnetic element puts it back, and a missing label target hides the label', () => {
  const label = { dataset: { visible: 'true' }, style: {} }
  const effects = new PointerEffects({}, label)
  const button = {
    style: {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 40 }),
  }
  effects.moveMagnet(button, { x: 90, y: 20 })
  assert.equal(button.style.translate, '6px 0px')
  effects.moveMagnet(null, { x: 300, y: 300 })
  assert.equal(button.style.translate, '')
  effects.moveLabel(null, { x: 0, y: 0 })
  assert.equal(label.dataset.visible, undefined)
})
