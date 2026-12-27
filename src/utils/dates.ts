type DatedItem = {
  date?: string
  startDate?: string
}

type HasEndDate = {
  endDate?: string | null
}

function toEndTime({ endDate }: HasEndDate) {
  if (!endDate || endDate.toLowerCase() === 'present') {
    return Number.MAX_SAFE_INTEGER
  }

  return Date.parse(endDate)
}

function toTime({ date, startDate }: DatedItem) {
  return Date.parse(date ?? startDate ?? '') || 0
}

/** Returns null for a missing date or a label such as "present". */
export function formatMonthYear(value?: string | null) {
  const date = new Date(value ?? '')

  if (Number.isNaN(date.getTime())) {
    return null
  }

  return date.toLocaleString('en-US', { month: 'short', timeZone: 'UTC', year: 'numeric' })
}

export function sortByDateDesc<T extends DatedItem>(items: T[]): T[] {
  return items.toSorted((a, b) => toTime(b) - toTime(a))
}

export function sortExperienceByEndDate<T extends HasEndDate>(items: T[]): T[] {
  return items.toSorted((a, b) => toEndTime(b) - toEndTime(a))
}
