import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, test } from 'node:test'

import { CLOUDFLARE_WEB_ANALYTICS } from './analytics.ts'

const REDIRECTS = readFileSync(new URL('../../public/_redirects', import.meta.url), 'utf-8')

describe('CLOUDFLARE_WEB_ANALYTICS', () => {
  test('Netlify proxies match the first-party analytics paths', () => {
    assert.match(
      REDIRECTS,
      new RegExp(
        `^${CLOUDFLARE_WEB_ANALYTICS.scriptPath}\\s+https://static.cloudflareinsights.com/beacon.min.js\\s+200$`,
        'mu'
      )
    )
    assert.match(
      REDIRECTS,
      new RegExp(
        `^${CLOUDFLARE_WEB_ANALYTICS.rumPath}\\s+https://cloudflareinsights.com/cdn-cgi/rum\\s+200$`,
        'mu'
      )
    )
  })
})
