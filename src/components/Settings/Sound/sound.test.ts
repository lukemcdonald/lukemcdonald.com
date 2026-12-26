import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { formatSoundToggleLabel } from './sound.ts'
import { playSound } from './utils.ts'

describe('formatSoundToggleLabel', () => {
  test('describes the current state', () => {
    assert.deepEqual(formatSoundToggleLabel(false), {
      label: 'Sounds off',
      pressed: 'false',
    })
    assert.deepEqual(formatSoundToggleLabel(true), {
      label: 'Sounds on',
      pressed: 'true',
    })
  })
})

describe('playSound', () => {
  test('no-ops without a window', () => {
    assert.doesNotThrow(() => {
      playSound('open')
    })
  })
})
