import type { PageEntry, PageSortOptions } from './pages.types'

function compareByTitle(a: PageEntry, b: PageEntry) {
  return a.data.title.localeCompare(b.data.title)
}

function compareByOrder(a: PageEntry, b: PageEntry) {
  return (a.data.order ?? 999) - (b.data.order ?? 999) || compareByTitle(a, b)
}

export function isPublishedPage(page: PageEntry) {
  return !page.data.draft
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
    description: seo.description || page.data.description || page.rendered?.html,
    ogImage: seo.ogImage,
    title: seo.title || page.data.title,
  }
}

export function sortPages(pages: PageEntry[], { sortBy }: PageSortOptions = {}): PageEntry[] {
  return pages.toSorted(sortBy === 'order' ? compareByOrder : compareByTitle)
}
