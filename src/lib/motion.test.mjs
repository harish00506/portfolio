/**
 * Why: The motion helpers fail silently: a missed cleanup leaves an element shifted or a page stuck
 *      mid-transition, and no build step notices.
 * What: Tests for ViewTransitions, PointerEffects and ColourWorld against small fakes, without a browser.
 * Result: The guards, the clean-up and the geometry are pinned.
 * Changelog: 2026-12-26 - Created.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { worldFor } from '../data/portfolio.js'
import { ColourWorld } from './colourWorld.js'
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

test('only Rekhon pages belong to the Rekhon world, with or without a trailing slash', () => {
  for (const page of ['/works/rekhon', '/rekhon', '/rekhon/', '/rekhon/docs', '/rekhon/design']) {
    assert.equal(worldFor(page), 'rekhon', page)
  }
  for (const page of ['/', '/works', '/works/kisanvoice-ai', '/journal', '/rekhon-other']) {
    assert.equal(worldFor(page), null, page)
  }
})

test('crossing a colour world is its own transition; moving inside one is not', () => {
  assert.equal(ColourWorld.kind(null, 'rekhon'), 'world-enter')
  assert.equal(ColourWorld.kind('rekhon', null), 'world-leave')
  assert.equal(ColourWorld.kind('rekhon', 'rekhon'), 'page')
  assert.equal(ColourWorld.kind(null, null), 'page')
  assert.equal(ColourWorld.className(null), '')
})

test('a world opens at the click, and Back closes it at the same point', () => {
  const world = new ColourWorld({ innerWidth: 1000, innerHeight: 800 })
  assert.deepEqual(world.origin('world-leave', true), { x: 500, y: 0 })
  world.noteClick({ detail: 1, clientX: 300, clientY: 400 })
  assert.deepEqual(world.origin('world-enter', false), { x: 300, y: 400 })
  world.noteClick({ detail: 1, clientX: 5, clientY: 5 })
  assert.deepEqual(world.origin('world-leave', true), { x: 300, y: 400 })
})

test('a keyboard click uses the middle of the focused element, kept inside the window', () => {
  const world = new ColourWorld({ innerWidth: 1000, innerHeight: 800 })
  const target = { getBoundingClientRect: () => ({ left: 100, top: 700, width: 200, height: 400 }) }
  world.noteClick({ detail: 0, clientX: 0, clientY: 0, target })
  assert.deepEqual(world.origin('world-enter', false), { x: 200, y: 800 })
})

test('applying a world replaces the last one, keeps the theme and colours the browser bar', () => {
  const classes = new Set(['dark', 'world-old'])
  const root = { classList: Object.assign(classes, { remove: (...n) => n.forEach((x) => classes.delete(x)) }) }
  const meta = { content: '' }
  const world = new ColourWorld({
    document: { documentElement: root, body: {}, querySelectorAll: () => [meta] },
    getComputedStyle: () => ({ backgroundColor: 'rgb(1, 2, 3)' }),
  })
  world.apply('rekhon')
  assert.deepEqual([...classes], ['dark', 'world-rekhon'])
  assert.equal(meta.content, 'rgb(1, 2, 3)')
  world.apply(null)
  assert.deepEqual([...classes], ['dark'])
})

test('switching the theme recolours the browser bar without touching the world', () => {
  const classes = new Set(['dark', 'world-rekhon'])
  const meta = { content: 'old' }
  new ColourWorld({
    document: { documentElement: { classList: classes }, body: {}, querySelectorAll: () => [meta] },
    getComputedStyle: () => ({ backgroundColor: 'rgb(4, 5, 6)' }),
  }).matchBrowserBar()
  assert.equal(meta.content, 'rgb(4, 5, 6)')
  assert.deepEqual([...classes], ['dark', 'world-rekhon'])
})
