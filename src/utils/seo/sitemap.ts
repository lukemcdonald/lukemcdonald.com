import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

const PAGES_DIR = 'src/content/pages'
const RESUME_BASICS = 'src/content/resume/basics.yaml'

type SitemapItem = {
  lastmod?: string
  url: string
}

export function applySitemapLastmod<T extends SitemapItem>(item: T): T & { lastmod?: string } {
  const lastmod = getSitemapLastmod(toSitemapPathname(item.url))

  if (!lastmod) {
    return item
  }

  return {
    ...item,
    lastmod,
  }
}

export function getFrontmatterLastmod(source: string) {
  const block = source.startsWith('---')
    ? (source.match(/^---\n(?<frontmatter>[\s\S]*?)\n---/u)?.groups?.frontmatter ?? '')
    : source
  const updated = block.match(/^updated:\s*['"]?(?<date>\d{4}-\d{2}-\d{2})['"]?/mu)?.groups?.date

  if (updated) {
    return updated
  }

  return block.match(/^date:\s*['"]?(?<date>\d{4}-\d{2}-\d{2})['"]?/mu)?.groups?.date
}

function getSitemapLastmod(pathname: string) {
  const filePath = resolveSitemapSourcePath(pathname)

  if (!existsSync(filePath)) {
    return
  }

  return getFrontmatterLastmod(readFileSync(filePath, 'utf-8'))
}

export function resolveSitemapSourcePath(pathname: string) {
  if (pathname === '/resume') {
    return RESUME_BASICS
  }

  if (pathname === '/') {
    return path.join(PAGES_DIR, 'index.md')
  }

  return path.join(PAGES_DIR, `${pathname}.md`)
}

export function toSitemapPathname(url: string) {
  const { pathname } = new URL(url)

  if (pathname === '/') {
    return '/'
  }

  return pathname.replace(/\/$/u, '')
}
