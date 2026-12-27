import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { STORAGE_KEYS } from '@/utils/storage'
import { installStorage } from '@/utils/storage.stub'

import { DEFAULT_THEME_COLOR } from './constants.ts'
import { getThemeColor } from './utils.ts'

describe('getThemeColor', () => {
  test('falls back to default when the stored color was removed', () => {
    for (const removed of ['green', 'neon']) {
      installStorage({ [STORAGE_KEYS.themeColor]: removed })

      assert.equal(getThemeColor(), DEFAULT_THEME_COLOR)
    }
  })
})
