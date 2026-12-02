export const MIN_UTC_OFFSET_MINUTES = -12 * 60
export const MAX_UTC_OFFSET_MINUTES = 14 * 60

export function isValidUtcOffsetMinutes(value) {
  return Number.isInteger(value)
    && value >= MIN_UTC_OFFSET_MINUTES
    && value <= MAX_UTC_OFFSET_MINUTES
    && value % 15 === 0
}

export function hostUtcOffsetMinutes(now = new Date()) {
  return -now.getTimezoneOffset()
}

export function localDateAtOffset(offsetMinutes, now = new Date()) {
  const shifted = new Date(now.getTime() + offsetMinutes * 60_000)
  return shifted.toISOString().slice(0, 10)
}

export function addDays(date, days) {
  const [year, month, day] = date.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10)
}

export function dateRangeAtOffset(offsetMinutes, now = new Date()) {
  const today = localDateAtOffset(offsetMinutes, now)
  return { min: today, max: addDays(today, 7) }
}

export function formatUtcOffset(offsetMinutes) {
  const sign = offsetMinutes < 0 ? '-' : '+'
  const absolute = Math.abs(offsetMinutes)
  const hours = Math.floor(absolute / 60)
  const minutes = absolute % 60
  return `UTC${sign}${hours}${minutes ? `:${String(minutes).padStart(2, '0')}` : ''}`
}
