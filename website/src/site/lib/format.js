// Small formatters for sizes, dates and counts.
export function formatBytes(n, language = 'en') {
  if (!Number.isFinite(n)) return ''
  if (n < 1024) return `${n} B`
  const units = ['KB', 'MB', 'GB']
  let v = n / 1024
  let i = 0
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024
    i += 1
  }
  const digits = v >= 10 ? 1 : 2
  const number = v.toLocaleString(language, { minimumFractionDigits: digits, maximumFractionDigits: digits })
  return `${number} ${units[i]}`
}

/** "2026-12-10" or an ISO time -> "Dec 10, 2026". */
export function formatDate(value, language = 'en') {
  if (!value) return ''
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T12:00:00Z` : value)
  if (Number.isNaN(d.getTime())) return String(value)
  return d.toLocaleDateString(language, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}

/** "2 days ago", "today". */
export function timeAgo(value) {
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return ''
  const days = Math.floor((Date.now() - d.getTime()) / 86400000)
  if (days <= 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 30) return `${days} days ago`
  const months = Math.floor(days / 30)
  return months === 1 ? 'a month ago' : `${months} months ago`
}

export const formatNumber = (n, language = 'en') => Number(n).toLocaleString(language)
