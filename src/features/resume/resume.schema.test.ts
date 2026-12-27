import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { createResumeSchema } from './resume.schema.ts'

const experience = {
  company: 'Acme',
  endDate: 'present',
  position: 'Engineer',
  startDate: '2021-12',
}

function isValid(entry: unknown) {
  return createResumeSchema().safeParse(entry).success
}

describe('createResumeSchema', () => {
  test('accepts a complete experience entry', () => {
    assert.deepEqual(createResumeSchema().parse(experience), experience)
  })

  test('rejects an experience entry without a position', () => {
    const { position, ...incomplete } = experience

    assert.equal(isValid(incomplete), false)
    assert.equal(isValid({ ...incomplete, title: position }), false)
  })

  test('rejects an education entry without an institution', () => {
    assert.equal(isValid([{ studyType: 'BA', title: 'Iowa' }]), false)
  })

  test('drops the updated date from basics', () => {
    assert.deepEqual(
      createResumeSchema().parse({ name: 'Luke', updated: new Date('2026-01-01') }),
      { name: 'Luke' }
    )
  })

  test('rejects a phone number, since every resume field is public', () => {
    assert.equal(isValid({ name: 'Luke', phone: '555-0100' }), false)
  })

  test('rejects impossible months and days', () => {
    assert.equal(isValid({ ...experience, startDate: '2021-13' }), false)
    assert.equal(isValid({ ...experience, startDate: '2021-00' }), false)
    assert.equal(isValid({ ...experience, startDate: '2021-01-32' }), false)
    assert.equal(isValid({ ...experience, startDate: '2021-01-31' }), true)
  })
})
