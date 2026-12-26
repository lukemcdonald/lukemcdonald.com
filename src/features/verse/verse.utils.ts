import type { Verse } from './verse.types'

import {
  FALLBACK_VERSE,
  YOUVERSION_API_ORIGIN,
  YOUVERSION_APP_KEY_HEADER,
  YOUVERSION_BSB_ID,
} from './verse.constants'

const DAY_MS = 86_400_000
const FALLBACK_CACHE_CONTROL = 'public, s-maxage=60'
const REQUEST_TIMEOUT_MS = 8000
const S_MAXAGE_SECONDS = 4 * 60 * 60

export function buildYouVersionVerseUrl(usfm: string, version = 'BSB') {
  return `https://www.bible.com/bible/${YOUVERSION_BSB_ID}/${usfm}.${version}`
}

export function getDayOfYear(date: Date) {
  const year = date.getUTCFullYear()
  const start = Date.UTC(year, 0, 1)
  const current = Date.UTC(year, date.getUTCMonth(), date.getUTCDate())

  return Math.floor((current - start) / DAY_MS) + 1
}

export function isVerse(value: unknown): value is Verse {
  const record = asRecord(value)

  if (!record) {
    return false
  }

  return (
    typeof record.reference === 'string' &&
    (record.source === 'api' || record.source === 'fallback') &&
    typeof record.text === 'string' &&
    typeof record.url === 'string'
  )
}

export function secondsUntilUtcMidnight(now = new Date()) {
  const next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1)

  return Math.max(1, Math.floor((next - now.getTime()) / 1000))
}

export function formatVerseCacheControl(now = new Date()) {
  const untilMidnight = secondsUntilUtcMidnight(now)
  const sMaxAge = Math.min(untilMidnight, S_MAXAGE_SECONDS)

  return `public, s-maxage=${sMaxAge}, stale-while-revalidate=${untilMidnight - sMaxAge}`
}

export function buildVerseCacheHeaders(source: Verse['source'], now = new Date()) {
  if (source === 'fallback') {
    return {
      'Cache-Control': FALLBACK_CACHE_CONTROL,
      'CDN-Cache-Control': FALLBACK_CACHE_CONTROL,
    }
  }

  const cacheControl = formatVerseCacheControl(now)

  return {
    'Cache-Control': cacheControl,
    'CDN-Cache-Control': `${cacheControl}, durable`,
  }
}

export function formatVerseLead(source: Verse['source']) {
  if (source === 'api') {
    return "Here's today's verse."
  }

  return "Here's a verse."
}

type VerseFetch = (url: string, init?: RequestInit) => Promise<Response>

export async function fetchTodayVerse(
  options: {
    appKey?: string
    fetch?: VerseFetch
    now?: Date
  } = {}
): Promise<Verse> {
  const { appKey, fetch: fetchFn = globalThis.fetch, now = new Date() } = options

  if (!appKey) {
    return FALLBACK_VERSE
  }

  try {
    return await loadYouVersionVerse(appKey, fetchFn, now)
  } catch {
    return FALLBACK_VERSE
  }
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return
  }

  return value as Record<string, unknown>
}

function readPassage(value: unknown): { content: string; reference: string } | undefined {
  const record = asRecord(value)
  const content = record?.content
  const reference = record?.reference

  if (typeof content !== 'string' || content.trim() === '') {
    return
  }

  if (typeof reference !== 'string' || reference.trim() === '') {
    return
  }

  return {
    content: content.trim(),
    reference: reference.trim(),
  }
}

function readPassageId(value: unknown): string | undefined {
  const passageId = asRecord(value)?.passage_id

  if (typeof passageId !== 'string' || passageId.trim() === '') {
    return
  }

  return passageId.trim()
}

async function requestJson(fetchFn: VerseFetch, url: string, appKey: string) {
  const response = await fetchFn(url, {
    headers: {
      Accept: 'application/json',
      [YOUVERSION_APP_KEY_HEADER]: appKey,
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })

  if (!response.ok) {
    throw new Error(String(response.status))
  }

  return response.json() as Promise<unknown>
}

async function loadYouVersionVerse(appKey: string, fetchFn: VerseFetch, now: Date) {
  const passageId = readPassageId(
    await requestJson(
      fetchFn,
      `${YOUVERSION_API_ORIGIN}/verse-of-the-days/${getDayOfYear(now)}`,
      appKey
    )
  )

  if (!passageId) {
    throw new Error('missing passage_id')
  }

  const passage = readPassage(
    await requestJson(
      fetchFn,
      `${YOUVERSION_API_ORIGIN}/bibles/${YOUVERSION_BSB_ID}/passages/${passageId}`,
      appKey
    )
  )

  if (!passage) {
    throw new Error('missing passage')
  }

  return {
    reference: passage.reference,
    source: 'api' as const,
    text: passage.content,
    url: buildYouVersionVerseUrl(passageId),
  }
}
