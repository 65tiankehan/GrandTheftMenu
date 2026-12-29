// The releases of the public repository: asked live from the GitHub API (cached for the session),
// with the list baked in at build time (scripts/gen_site_content.py) as the fallback, so the page
// always shows a version and working download links, even offline or when GitHub rate-limits.
//
//   const { latest, releases, live, totalDownloads } = useReleases()
//   latest = { tag, name, date, prerelease, url, assets: [{ name, size, downloads, url }] }
import { useEffect, useState } from 'react'
import { RELEASES_FALLBACK } from '../content/generated.js'
import { REPO, RELEASES_URL } from '../content/links.js'
import { releasePage, trustedRepoUrl } from './releaseUrl.js'

const CACHE_KEY = 'gtm-site-releases-v3'
const CACHE_MS = 10 * 60 * 1000

function cleanRelease(release) {
  const assets = Array.isArray(release?.assets) ? release.assets : []
  return {
    ...release,
    url: releasePage(release?.url) || trustedRepoUrl(release?.url) || RELEASES_URL,
    assets: assets.flatMap((asset) => {
      const url = trustedRepoUrl(asset?.url)
      return url ? [{ ...asset, url }] : []
    }),
  }
}

function normalise(list) {
  return list.map((r) => cleanRelease({
    tag: r.tag_name,
    name: r.name || r.tag_name,
    date: r.published_at,
    prerelease: !!r.prerelease,
    url: r.html_url,
    assets: (r.assets || []).map((a) => ({
      name: a.name, size: a.size, digest: a.digest, downloads: a.download_count, url: a.browser_download_url,
    })),
  }))
}

async function allReleases() {
  const releases = new Map()
  for (let page = 1; ; page++) {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100&page=${page}`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (!res.ok) throw new Error(`GitHub ${res.status}`)
    const batch = await res.json()
    for (const release of batch) {
      if (!release.draft) releases.set(release.id, release)
    }
    if (batch.length < 100) return normalise([...releases.values()])
  }
}

let inflight = null
function fetchReleases() {
  if (!inflight) inflight = allReleases().finally(() => { inflight = null })
  return inflight
}

function readCache() {
  try {
    const c = JSON.parse(sessionStorage.getItem(CACHE_KEY))
    if (c && Date.now() - c.at < CACHE_MS && Array.isArray(c.list) && c.list.length) {
      return c.list.filter((release) => release && typeof release === 'object').map(cleanRelease)
    }
  } catch {
    // no cache
  }
  return null
}

export default function useReleases() {
  const [state, setState] = useState(() => {
    const cached = readCache()
    return { list: cached || RELEASES_FALLBACK, live: !!cached, error: null }
  })
  useEffect(() => {
    if (state.live) return undefined
    let alive = true
    fetchReleases().then((list) => {
      if (!alive || !list.length) return
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), list }))
      } catch {
        // fine
      }
      setState({ list, live: true, error: null })
    }).catch((error) => {
      if (alive) setState((s) => ({ ...s, error }))
    })
    return () => {
      alive = false
    }
  }, [state.live])

  const releases = state.list
  const latest = releases.find((r) => !r.prerelease) || releases[0] || null
  const totalDownloads = releases.reduce((sum, r) => sum + r.assets.reduce((s, a) => s + (a.downloads || 0), 0), 0)
  return { releases, latest, live: state.live, error: state.error, totalDownloads }
}
