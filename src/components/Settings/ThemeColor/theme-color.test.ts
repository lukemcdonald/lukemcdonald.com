import assert from 'node:assert/strict'
import { beforeEach, describe, test } from 'node:test'

import { installStorage } from '@/utils/storage.stub'

import { applyThemeColorSelection } from './theme-color.ts'
import { getThemeColor } from './utils.ts'

describe('applyThemeColorSelection', () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, 'document', {
      configurable: true,
      value: { documentElement: { dataset: {} } },
    })
    installStorage()
  })

  test('applies a known color', () => {
    const applied = applyThemeColorSelection('blue')

    assert.equal(applied, true)
    assert.equal(getThemeColor(), 'blue')
  })

  test('does not write unknown colors', () => {
    applyThemeColorSelection('blue')

    const applied = applyThemeColorSelection('hotpink')

    assert.equal(applied, false)
    assert.equal(getThemeColor(), 'blue')
  })
})
