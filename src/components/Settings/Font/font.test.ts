import assert from 'node:assert/strict'
import { beforeEach, describe, test } from 'node:test'

import { STORAGE_KEYS } from '@/utils/storage'
import { installStorage } from '@/utils/storage.stub'

import { DEFAULT_FONT_PAIRING, getFontPairing, selectFontOption } from './font.ts'
import { buildFontPairingStyleId } from './load-pairing.ts'
import { FONT_PAIRING_CSS_SCRIPT_ID } from './pairings.ts'

function installFontDocument() {
  const styles = new Map<string, { id: string; textContent: string }>()

  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
      createElement() {
        return { id: '', textContent: '' }
      },
      documentElement: {
        dataset: {},
      },
      querySelector(selector: string) {
        const id = selector.slice(1)

        if (id === FONT_PAIRING_CSS_SCRIPT_ID) {
          return {
            textContent: JSON.stringify({
              live: '.live{}',
              play: '.play{}',
              work: '.work{}',
            }),
          }
        }

        return styles.get(id) ?? null
      },
      head: {
        append(node: { id: string; textContent: string }) {
          styles.set(node.id, node)
        },
      },
    },
  })
}

describe('selectFontOption', () => {
  beforeEach(() => {
    installFontDocument()
    installStorage()
  })

  test('applies a known pairing and persists it', () => {
    const applied = selectFontOption('live')

    assert.equal(applied, true)
    assert.equal(getFontPairing(), 'live')
    assert.equal(document.documentElement.dataset.font, 'live')
    assert.equal(localStorage.getItem(STORAGE_KEYS.font), 'live')
    assert.equal(
      document.querySelector(`#${buildFontPairingStyleId('live')}`)?.textContent,
      '.live{}'
    )
  })

  test('toggles the active pairing back to default', () => {
    selectFontOption('work')

    const applied = selectFontOption('work')

    assert.equal(applied, true)
    assert.equal(getFontPairing(), DEFAULT_FONT_PAIRING)
    assert.equal(document.documentElement.dataset.font, undefined)
    assert.equal(localStorage.getItem(STORAGE_KEYS.font), null)
  })
})

describe('getFontPairing', () => {
  test('falls back when storage has an unknown pairing', () => {
    installStorage({ [STORAGE_KEYS.font]: 'comic-sans' })

    assert.equal(getFontPairing(), DEFAULT_FONT_PAIRING)
  })
})
