import assert from 'node:assert/strict'
import { beforeEach, describe, test } from 'node:test'

import { installStorage } from '@/utils/storage.stub'

import { applyGlassSelection } from './glass.ts'
import { getGlassLevel } from './utils.ts'

describe('applyGlassSelection', () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, 'document', {
      configurable: true,
      value: { documentElement: { dataset: {} } },
    })
    installStorage()
  })

  test('applies a known glass level', () => {
    const applied = applyGlassSelection('solid')

    assert.equal(applied, true)
    assert.equal(getGlassLevel(), 'solid')
  })

  test('does not write unknown glass levels', () => {
    applyGlassSelection('clear')

    const applied = applyGlassSelection('frosted')

    assert.equal(applied, false)
    assert.equal(getGlassLevel(), 'clear')
  })
})
