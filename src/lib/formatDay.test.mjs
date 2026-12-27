// Why: one date format for every page. What: checks both lengths and the day boundary. Result: a date
// never shifts by a day with the time zone. Changelog: 2026-12-27 - Created.
import test from 'node:test'
import assert from 'node:assert/strict'
import { formatDay } from './formatDay.js'

test('short by default, long on request', () => {
  assert.equal(formatDay('2026-10-10'), '10 Oct 2026')
  assert.equal(formatDay('2026-07-25', 'long'), '25 July 2026')
})

test('the day does not move in a time zone behind or ahead of UTC', () => {
  const before = process.env.TZ
  for (const zone of ['America/Los_Angeles', 'Asia/Kolkata']) {
    process.env.TZ = zone
    assert.equal(formatDay('2027-01-01'), '1 Jan 2027')
  }
  if (before === undefined) delete process.env.TZ
  else process.env.TZ = before
})
