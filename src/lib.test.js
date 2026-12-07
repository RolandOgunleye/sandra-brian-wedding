import { test } from 'node:test'
import assert from 'node:assert/strict'
import { findGuest, percent, timeLeft } from './lib.js'

test('findGuest matches email, phone and rejects unknowns', () => {
  assert.equal(findGuest('  ALEX@example.com ').name, 'Alex Morgan')
  assert.equal(findGuest('416-555-0789').name, 'Jordan Lee')
  assert.equal(findGuest('+1 (416) 555-0456').name, 'Priya Shah')
  assert.equal(findGuest('555'), null) // too few digits
  assert.equal(findGuest('nobody@example.com'), null)
  assert.equal(findGuest(''), null)
})

test('percent caps at 100', () => {
  assert.equal(percent({ raised: 50, price: 200 }), 25)
  assert.equal(percent({ raised: 300, price: 200 }), 100)
})

test('timeLeft splits the gap and never goes negative', () => {
  const now = new Date('2027-01-01T00:00:00')
  assert.deepEqual(timeLeft(new Date('2027-01-02T03:04:05'), now), { Days: 1, Hours: 3, Mins: 4, Secs: 5 })
  assert.deepEqual(timeLeft(new Date('2026-01-01'), now), { Days: 0, Hours: 0, Mins: 0, Secs: 0 })
})
