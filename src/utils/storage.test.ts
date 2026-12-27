import assert from 'node:assert/strict'
import { afterEach, describe, test } from 'node:test'

import { installStorage } from './storage.stub.ts'
import {
  getStorageItem,
  getStorageKeys,
  getStoredChoice,
  removeStorageItem,
  setStorageItem,
} from './storage.ts'

function installBlockedStorage() {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    get() {
      throw new Error('blocked')
    },
  })
}

describe('getStorageItem', () => {
  afterEach(() => {
    delete (globalThis as { localStorage?: Storage }).localStorage
  })

  test('returns the stored value', () => {
    installStorage({ color: 'dark' })

    assert.equal(getStorageItem('color'), 'dark')
  })

  test('returns null when storage is blocked', () => {
    installBlockedStorage()

    assert.equal(getStorageItem('color'), null)
  })
})

describe('getStorageKeys', () => {
  afterEach(() => {
    delete (globalThis as { localStorage?: Storage }).localStorage
  })

  test('returns stored keys', () => {
    installStorage({ a: 'live', b: 'dark' })

    assert.deepEqual(getStorageKeys().toSorted(), ['a', 'b'])
  })

  test('returns an empty list when storage is blocked', () => {
    installBlockedStorage()

    assert.deepEqual(getStorageKeys(), [])
  })
})

describe('getStoredChoice', () => {
  test('returns the stored choice, or the fallback when it is unknown or missing', () => {
    installStorage({ known: 'dark', unknown: 'sepia' })

    assert.equal(getStoredChoice('known', ['light', 'dark'], 'light'), 'dark')
    assert.equal(getStoredChoice('unknown', ['light', 'dark'], 'light'), 'light')
    assert.equal(getStoredChoice('missing', ['light', 'dark'], 'light'), 'light')
  })
})

describe('removeStorageItem', () => {
  afterEach(() => {
    delete (globalThis as { localStorage?: Storage }).localStorage
  })

  test('removes the stored value', () => {
    const storage = installStorage({ font: 'live' })

    removeStorageItem('font')

    assert.deepEqual(Object.keys(storage), [])
  })

  test('does not throw when storage is blocked', () => {
    installBlockedStorage()

    removeStorageItem('font')
  })
})

describe('setStorageItem', () => {
  afterEach(() => {
    delete (globalThis as { localStorage?: Storage }).localStorage
  })

  test('writes the value', () => {
    const storage = installStorage()

    setStorageItem('glass', 'solid')

    assert.equal(storage.glass, 'solid')
  })

  test('does not throw when storage is blocked', () => {
    installBlockedStorage()

    setStorageItem('glass', 'solid')
  })
})
