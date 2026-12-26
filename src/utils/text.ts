const BLOCK_TAG_PATTERN =
  /<\/?(?:blockquote|br|dd|div|dl|dt|figcaption|figure|h[1-6]|hr|li|ol|p|pre|section|table|td|th|tr|ul)\b[^>]*>/giu

export function stripHtmlAndTruncate(content?: string, maxLength = 160, ellipsis = '...'): string {
  if (!content) {
    return ''
  }

  const cleanText = content
    .replaceAll(BLOCK_TAG_PATTERN, ' ')
    .replaceAll(/<[^>]*>/gu, '')
    .replaceAll(/\s+/gu, ' ')
    .trim()

  if (cleanText.length <= maxLength) {
    return cleanText
  }

  const limit = maxLength - ellipsis.length
  const truncated = cleanText.slice(0, limit)
  const lastSpace = truncated.lastIndexOf(' ')
  const isMidWord = cleanText[limit] !== ' '

  if (isMidWord && lastSpace > 0) {
    return truncated.slice(0, lastSpace) + ellipsis
  }

  return truncated + ellipsis
}
