export function parseContentId(id: string) {
  const parts = id.split('/')
  const section = parts[0] || ''
  const itemId = parts.slice(1).join('/')

  return {
    isTopLevel: parts.length === 1,
    itemId,
    section,
  }
}

export function toPagePath(id: string) {
  if (id === 'index') {
    return '/'
  }

  return `/${id}`
}

export function toPageHref(id: string, origin: string | URL) {
  return new URL(toPagePath(id), origin).href
}
