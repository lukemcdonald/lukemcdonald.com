import { loadNavigationGroups } from '@/features/navigation/navigation.server'

export async function loadWebMcpPages() {
  const groups = await loadNavigationGroups()

  return [{ href: '/', name: 'Home' }, ...groups.flatMap((group) => group.links)]
}
