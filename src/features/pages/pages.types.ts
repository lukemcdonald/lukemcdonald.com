import type { CollectionEntry } from 'astro:content'

export type PageEntry = CollectionEntry<'pages'>

export interface PageSortOptions {
  sortBy?: 'order' | 'title'
}
