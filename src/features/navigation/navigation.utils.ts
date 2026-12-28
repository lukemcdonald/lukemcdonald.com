import type { MenuLinkItem, NavigationGroup } from './navigation.types'
import type { PageEntry } from '@/features/pages/pages.types'

export const HEADER_TRIGGER_CLASS =
  'rounded-md bg-black/0 px-2.5 py-2 text-base font-semibold tracking-wide text-primary-900 uppercase focus-ring hover:bg-black/5 sm:px-3'

export const RESUME_LINK: MenuLinkItem = { href: '/resume', name: 'Resume' }

export type BuildNavigationOptions = {
  forMenu?: boolean
}

type NavPage = Pick<PageEntry, 'id'> & {
  data: Pick<PageEntry['data'], 'hideFromMenu' | 'navGroup' | 'title'>
}

function toPageLink(page: NavPage): MenuLinkItem {
  return {
    href: `/${page.id}`,
    name: page.data.title,
  }
}

function linksForNavGroup(
  pages: NavPage[],
  navGroup: NonNullable<NavPage['data']['navGroup']>,
  forMenu?: boolean
): MenuLinkItem[] {
  return pages
    .filter(({ data }) => {
      return data.navGroup === navGroup && !(forMenu && data.hideFromMenu)
    })
    .map(toPageLink)
}

export function buildNavigationGroups(
  pages: NavPage[],
  options: BuildNavigationOptions = {}
): NavigationGroup[] {
  const { forMenu } = options

  return [
    { links: [RESUME_LINK, ...linksForNavGroup(pages, 'work', forMenu)], name: 'Work' },
    { links: linksForNavGroup(pages, 'play', forMenu), name: 'Play' },
    { links: linksForNavGroup(pages, 'live', forMenu), name: 'Live' },
  ]
}

export function toHrefTestId(prefix: string, href: string): string {
  return `${prefix}-${toTestIdSlug(href) || 'home'}`
}

export function toNavMenuId(name: string): string {
  return `nav-menu-${toTestIdSlug(name)}`
}

export function toPaletteNavGroupId(name: string): string {
  return `command-palette-nav-${toTestIdSlug(name)}`
}

export function toTestIdSlug(value: string): string {
  return value
    .trim()
    .replace(/^\//u, '')
    .toLowerCase()
    .split('/')
    .map((segment) => {
      return segment.replaceAll(/[^a-z0-9]+/gu, '-').replaceAll(/^-+|-+$/gu, '')
    })
    .filter((segment) => {
      return segment !== ''
    })
    .join('--')
}
