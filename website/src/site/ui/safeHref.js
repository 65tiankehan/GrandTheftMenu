// Markdown may link to https pages and to this site. Other schemes are not links.
export function safeHref(url) {
  const value = String(url ?? '').trim()
  if (!value || /[\u0000-\u001F\u007F\\]/.test(value) || value.startsWith('//')) return null
  if (value.startsWith('#') || value.startsWith('/') || value.startsWith('?')) return value
  if (!/^[a-z][a-z0-9+.-]*:/i.test(value)) return value.includes(':') ? null : value
  try {
    const parsed = new URL(value)
    if (parsed.protocol !== 'https:' || parsed.username || parsed.password) return null
    return parsed.href
  } catch {
    return null
  }
}
