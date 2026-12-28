import type { NavigationGroup } from './navigation.types'
import type { BuildNavigationOptions } from './navigation.utils'

import { loadPublishedPages } from '@/features/pages/pages.server'

import { buildNavigationGroups } from './navigation.utils'

export async function loadNavigationGroups(
  options?: BuildNavigationOptions
): Promise<NavigationGroup[]> {
  const pages = await loadPublishedPages({
    sortBy: 'order',
  })

  return buildNavigationGroups(pages, options)
}
