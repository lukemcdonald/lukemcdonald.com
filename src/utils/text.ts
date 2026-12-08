export function stripHtmlAndTruncate(content?: string, maxLength = 160, ellipsis = '...'): string {
  if (!content) {
    return ''
  }

  const cleanText = content
    .replaceAll(/<[^>]*>/gu, '')
    .replaceAll(/\s+/gu, ' ')
    .trim()

  if (cleanText.length <= maxLength) {
    return cleanText
  }

  const truncated = cleanText.slice(0, maxLength)
  const lastSpace = truncated.lastIndexOf(' ')

  if (lastSpace > 0) {
    return truncated.slice(0, lastSpace) + ellipsis
  }

  return truncated + ellipsis
}
