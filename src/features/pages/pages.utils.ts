import type { PageEntry, PageFilterOptions } from './pages.types'

function compareByOrder(a: PageEntry, b: PageEntry) {
  const orderA = a.data.order ?? 999
  const orderB = b.data.order ?? 999

  if (orderA === orderB) {
    return a.data.title.localeCompare(b.data.title)
  }

  return orderA - orderB
}

function compareByTitle(a: PageEntry, b: PageEntry) {
  return a.data.title.localeCompare(b.data.title)
}

function getContentDirectory(id: string) {
  if (!id.includes('/')) {
    return ''
  }

  return id.split('/')[0]
}

function isIncluded(id: string, included: Set<string> | null) {
  if (!included) {
    return true
  }

  return included.has(id) || included.has(getContentDirectory(id))
}

function isMatchingPageFilter(entry: PageEntry, included: Set<string> | null) {
  if (entry.data.draft) {
    return false
  }

  return isIncluded(entry.id, included)
}

function sortByOrder(pages: PageEntry[]) {
  return [...pages].toSorted(compareByOrder)
}

function sortByTitle(pages: PageEntry[]) {
  return [...pages].toSorted(compareByTitle)
}

function firstPresent(...values: (string | undefined)[]) {
  for (const value of values) {
    if (value) {
      return value
    }
  }
}

const SORT_BY_FIELD = {
  order: sortByOrder,
  title: sortByTitle,
} as const

export function buildPagesFilter(options: PageFilterOptions = {}) {
  const included = options.include ? new Set(options.include) : null

  return (entry: PageEntry) => isMatchingPageFilter(entry, included)
}

export function omitIndexPage<T extends { id: string }>(pages: T[]) {
  return pages.filter((page) => {
    return page.id !== 'index'
  })
}

export function toPageSeo(page: {
  data: Pick<PageEntry['data'], 'description' | 'seo' | 'title'>
  rendered?: { html?: string } | null
}) {
  const seo = page.data.seo || {}

  return {
    description: firstPresent(seo.description, page.data.description, page.rendered?.html),
    ogImage: seo.ogImage,
    title: seo.title || page.data.title,
  }
}

export function sortPages(pages: PageEntry[], options: PageFilterOptions = {}): PageEntry[] {
  const { sortBy = 'title' } = options

  return SORT_BY_FIELD[sortBy](pages)
}
