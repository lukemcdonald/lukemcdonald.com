import type { SeoMeta } from './types.ts'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { GLOBAL_CONFIG } from '@/configs/global'

import { buildGraphJsonLd } from './schema.ts'

type GraphNode = Record<string, unknown>

function meta(overrides: Partial<SeoMeta> = {}): SeoMeta {
  return {
    canonicalUrl: `${origin()}/about`,
    title: 'About',
    ...overrides,
  }
}

function origin() {
  return GLOBAL_CONFIG.site.origin
}

function pageNode(seoMeta: SeoMeta) {
  return buildGraphJsonLd(seoMeta)['@graph'][1] as GraphNode
}

function personId() {
  return `${origin()}/#person`
}

function personNode(seoMeta: SeoMeta, person?: Parameters<typeof buildGraphJsonLd>[1]) {
  return buildGraphJsonLd(seoMeta, person)['@graph'][2] as GraphNode
}

function personRef() {
  return { '@id': personId() }
}

function websiteId() {
  return `${origin()}/#website`
}

function websiteNode(seoMeta: SeoMeta) {
  return buildGraphJsonLd(seoMeta)['@graph'][0]
}

describe('buildGraphJsonLd', () => {
  test('returns a three-node @graph of WebSite, page, then Person', () => {
    const jsonLd = buildGraphJsonLd(meta())
    const [website, page, person] = jsonLd['@graph']

    assert.equal(jsonLd['@context'], 'https://schema.org')
    assert.equal(jsonLd['@graph'].length, 3)
    assert.equal(website['@type'], 'WebSite')
    assert.equal(page['@type'], 'WebPage')
    assert.equal(person['@type'], 'Person')
  })

  test('website node uses a distinct @id and points publisher at Person', () => {
    const website = websiteNode(meta())

    assert.deepEqual(website, {
      '@id': websiteId(),
      '@type': 'WebSite',
      alternateName: new URL(origin()).hostname,
      name: GLOBAL_CONFIG.name,
      publisher: personRef(),
      url: origin(),
    })
  })
})

describe('Person JSON-LD', () => {
  test('describes Luke McDonald from site data', () => {
    const person = personNode(meta())

    assert.deepEqual(person, {
      '@id': personId(),
      '@type': 'Person',
      email: GLOBAL_CONFIG.author.email,
      name: GLOBAL_CONFIG.author.name,
      sameAs: GLOBAL_CONFIG.author.profiles.map((profile) => {
        return profile.url
      }),
      url: origin(),
    })
  })

  test('includes jobTitle, image, and description when provided', () => {
    const fields = {
      description: 'A short summary.',
      image: `${origin()}/headshot.jpg`,
      jobTitle: 'Engineer',
    }
    const person = personNode(meta(), fields)

    assert.equal(person.description, fields.description)
    assert.equal(person.image, fields.image)
    assert.equal(person.jobTitle, fields.jobTitle)
  })
})

describe('page JSON-LD', () => {
  test('describes a WebPage published by the Person', () => {
    const page = pageNode(meta())

    assert.equal(page['@type'], 'WebPage')
    assert.deepEqual(page.publisher, personRef())
  })

  test('uses the canonical URL as @id and url', () => {
    const canonicalUrl = `${origin()}/i-am-a/father`
    const page = pageNode(meta({ canonicalUrl }))

    assert.equal(page['@id'], canonicalUrl)
    assert.equal(page.url, canonicalUrl)
  })

  test('sets headline and name from the title', () => {
    const page = pageNode(meta({ title: 'TREAD Talks' }))

    assert.equal(page.headline, 'TREAD Talks')
    assert.equal(page.name, 'TREAD Talks')
  })

  test('includes description when provided', () => {
    const page = pageNode(meta({ description: 'A short summary.' }))

    assert.equal(page.description, 'A short summary.')
  })

  test('includes datePublished and dateModified only when dates are given', () => {
    const pubDate = new Date('2024-01-15T00:00:00.000Z')
    const modDate = new Date('2024-06-01T00:00:00.000Z')
    const withDates = pageNode(meta({ modDate, pubDate }))
    const withoutDates = pageNode(meta())

    assert.equal(withDates.datePublished, pubDate.toISOString())
    assert.equal(withDates.dateModified, modDate.toISOString())
    assert.equal('datePublished' in withoutDates, false)
    assert.equal('dateModified' in withoutDates, false)
  })

  test('includes only the date fields that are provided', () => {
    const pubDate = new Date('2023-03-01T00:00:00.000Z')
    const publishedOnly = pageNode(meta({ pubDate }))
    const modifiedOnly = pageNode(meta({ modDate: pubDate }))

    assert.equal(publishedOnly.datePublished, pubDate.toISOString())
    assert.equal('dateModified' in publishedOnly, false)
    assert.equal(modifiedOnly.dateModified, pubDate.toISOString())
    assert.equal('datePublished' in modifiedOnly, false)
  })

  test('sets the page language', () => {
    const page = pageNode(meta({ lang: 'es' }))

    assert.equal(page.inLanguage, 'es')
  })

  test('marks the page as part of the website node', () => {
    const page = pageNode(meta())

    assert.deepEqual(page.isPartOf, { '@id': websiteId() })
  })
})
