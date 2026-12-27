import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { fontPairingFacesCss } from './pairings.ts'

describe('fontPairingFacesCss', () => {
  test('maps each pairing to its family css, sorted and without repeats', () => {
    assert.deepEqual(
      fontPairingFacesCss((cssVariable) => {
        return `${cssVariable};`
      }),
      {
        live: '--font-lora;--font-source-sans-3;',
        play: '--font-fredoka;--font-nunito;',
        work: '--font-ibm-plex-sans;--font-space-grotesk;',
      }
    )
  })
})
