import type { SeoMeta } from './types'

import { GLOBAL_CONFIG } from '@/configs/global'

type PersonSchemaFields = {
  description?: string
  image?: string
  jobTitle?: string
}

function personId() {
  return `${GLOBAL_CONFIG.site.origin}/#person`
}

function personRef() {
  return { '@id': personId() }
}

function websiteId() {
  return `${GLOBAL_CONFIG.site.origin}/#website`
}

function buildPersonJsonLd(person: PersonSchemaFields = {}) {
  return {
    '@id': personId(),
    '@type': 'Person',
    ...(person.description && { description: person.description }),
    email: GLOBAL_CONFIG.author.email,
    ...(person.image && { image: person.image }),
    ...(person.jobTitle && { jobTitle: person.jobTitle }),
    name: GLOBAL_CONFIG.author.name,
    sameAs: GLOBAL_CONFIG.author.profiles.map((profile) => {
      return profile.url
    }),
    url: GLOBAL_CONFIG.author.url,
  }
}

function buildWebsiteJsonLd() {
  return {
    '@id': websiteId(),
    '@type': 'WebSite',
    alternateName: new URL(GLOBAL_CONFIG.site.origin).hostname,
    name: GLOBAL_CONFIG.name,
    publisher: personRef(),
    url: GLOBAL_CONFIG.site.origin,
  }
}

function buildPageJsonLd({ canonicalUrl, description, lang, modDate, pubDate, title }: SeoMeta) {
  return {
    '@id': canonicalUrl,
    '@type': 'WebPage',
    description,
    headline: title,
    inLanguage: lang,
    isPartOf: { '@id': websiteId() },
    name: title,
    url: canonicalUrl,
    ...(modDate && { dateModified: modDate.toISOString() }),
    ...(pubDate && { datePublished: pubDate.toISOString() }),
    publisher: personRef(),
  }
}

export function buildGraphJsonLd(meta: SeoMeta, person: PersonSchemaFields = {}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [buildWebsiteJsonLd(), buildPageJsonLd(meta), buildPersonJsonLd(person)],
  }
}
