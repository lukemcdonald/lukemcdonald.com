import type { ImageMetadata } from 'astro'

export interface SeoMeta {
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
