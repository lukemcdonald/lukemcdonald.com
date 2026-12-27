import type { ImageMetadata } from 'astro'

export interface SeoMeta {
  author?: {
    name: string
  }
  canonicalUrl: string
  description?: string
  dir?: 'ltr' | 'rtl' | 'auto'
  heading?: string
  lang?: string
  modDate?: Date
  ogImage?: string
  photo?: ImageMetadata
  pubDate?: Date
  title: string
}
