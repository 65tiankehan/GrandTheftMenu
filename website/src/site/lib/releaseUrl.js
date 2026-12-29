// Links that come from the GitHub API. Only https release URLs of this repository pass.
// A download URL is accepted as data, and releasePage turns it into the tag page.
import { REPO, RELEASES_URL } from '../content/links.js'

const REPO_PATH = `/${REPO}`
const REPO_PATH_RE = REPO_PATH.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function decodePart(raw) {
  try {
    return decodeURIComponent(raw)
  } catch {
    return null
  }
}

function safeTag(raw) {
  const tag = decodePart(raw)
  if (!tag || !/^[\w.+-]{1,80}$/.test(tag)) return null
  return tag
}

function safeFile(raw) {
  const name = decodePart(raw)
  if (!name || !/^[\w.+-]{1,120}$/.test(name)) return null
  return name
}

function classified(pathname) {
  if (pathname === `${REPO_PATH}/releases`) return { kind: 'releases' }
  if (pathname === `${REPO_PATH}/releases/latest`) return { kind: 'latest' }
  const tagged = pathname.match(new RegExp(`^${REPO_PATH_RE}/releases/tag/([^/]+)/?$`))
  if (tagged) {
    const tag = safeTag(tagged[1])
    if (tag) return { kind: 'tag', tag }
  }
  const download = pathname.match(new RegExp(`^${REPO_PATH_RE}/releases/download/([^/]+)/([^/]+)$`))
  if (download) {
    const tag = safeTag(download[1])
    if (tag && safeFile(download[2])) return { kind: 'download', tag }
  }
  return null
}

export function trustedRepoUrl(url) {
  if (typeof url !== 'string' || url !== url.trim()) return null
  if (/[\u0000-\u001F\u007F\\]/.test(url)) return null
  let parsed
  try {
    parsed = new URL(url)
  } catch {
    return null
  }
  if (parsed.protocol !== 'https:' || parsed.hostname !== 'github.com') return null
  if (parsed.username || parsed.password || parsed.port) return null
  if (!classified(parsed.pathname)) return null
  // Keep the caller's string. Re-serializing would turn %2B into + and miss the pinned file.
  return url
}

// The release page for a repository URL. Download links become the tag page, not the file.
export function releasePage(url) {
  const trusted = trustedRepoUrl(url)
  if (!trusted) return null
  const info = classified(new URL(trusted).pathname)
  if (!info) return null
  if (info.kind === 'download' || info.kind === 'tag') {
    return `${RELEASES_URL}/tag/${encodeURIComponent(info.tag)}`
  }
  if (info.kind === 'releases') return RELEASES_URL
  if (info.kind === 'latest') return `${RELEASES_URL}/latest`
  return null
}
