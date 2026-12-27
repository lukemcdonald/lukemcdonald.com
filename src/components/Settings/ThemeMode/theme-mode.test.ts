import assert from 'node:assert/strict'
import { beforeEach, describe, test } from 'node:test'

import { installStorage } from '@/utils/storage.stub'

import { applyThemeModeSelection } from './theme-mode.ts'
import { getThemeMode } from './utils.ts'

describe('applyThemeModeSelection', () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, 'document', {
      configurable: true,
      value: { documentElement: { classList: { toggle() {} } } },
    })
    installStorage()
  })

  test('applies a known mode', () => {
    const applied = applyThemeModeSelection('dark')

    assert.equal(applied, true)
    assert.equal(getThemeMode(), 'dark')
  })

  test('does not write unknown modes', () => {
    applyThemeModeSelection('light')

    const applied = applyThemeModeSelection('sepia')

    assert.equal(applied, false)
    assert.equal(getThemeMode(), 'light')
  })
})
