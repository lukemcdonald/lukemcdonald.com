import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { formatMonthYear, sortByDateDesc, sortExperienceByEndDate } from './dates.ts'

describe('formatMonthYear', () => {
  test('formats a year-month value as Mon YYYY', () => {
    assert.equal(formatMonthYear('2023-11'), 'Nov 2023')
  })

  test('returns null when the value cannot be parsed', () => {
    assert.equal(formatMonthYear('present'), null)
    assert.equal(formatMonthYear(null), null)
  })
})

describe('sortByDateDesc', () => {
  test('uses date then startDate and puts undated items last', () => {
    const items: { date?: string; id: string; startDate?: string }[] = [
      { id: 'undated' },
      { id: 'start-only', startDate: '2021-06-01' },
      { date: '2023-01-01', id: 'dated' },
    ]

    const sorted = sortByDateDesc(items)

    assert.deepEqual(
      sorted.map((item) => item.id),
      ['dated', 'start-only', 'undated']
    )
  })
})

describe('sortExperienceByEndDate', () => {
  test('puts present roles first, then newest end dates', () => {
    const items = [
      { endDate: '2020-01-01', id: 'old' },
      { endDate: 'present', id: 'current' },
      { endDate: '2023-06-01', id: 'recent' },
    ]

    const sorted = sortExperienceByEndDate(items)

    assert.deepEqual(
      sorted.map((item) => item.id),
      ['current', 'recent', 'old']
    )
  })
})
