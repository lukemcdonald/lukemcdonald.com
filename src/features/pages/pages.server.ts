import type { PageSortOptions } from './pages.types'

import { getCollection } from 'astro:content'

import { isPublishedPage, sortPages } from './pages.utils'

export async function loadPublishedPages(options?: PageSortOptions) {
  const pages = await getCollection('pages', isPublishedPage)

  return sortPages(pages, options)
}
