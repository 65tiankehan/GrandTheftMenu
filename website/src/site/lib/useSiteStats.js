// The live numbers under the page: GitHub stars, downloads over all releases, days since the
// last release and visitors of the website. Everything is fetched in the browser and cached for
// a few minutes; while a request is in flight or fails the card shows a dash.
//
//   const { visitors, stars, downloads, daysSinceUpdate, latestTag } = useSiteStats()
import { useEffect, useState } from 'react'
import useReleases from './useReleases.js'
import { REPO } from '../content/links.js'

const CACHE_MS = 10 * 60 * 1000
const REPO_KEY = 'gtm-site-repo-v1'
const VISITOR_KEY = 'gtm-site-visitors-v1'

// Keep local development out of the public visitor count.
const VISITOR_PATH = location.hostname === 'apothekker.github.io'
  ? 'apothekker.github.io/GrandTheftMenu/'
  : 'localhost/'
const VISITOR_URL = 'https://api.visitorbadge.io/api/visitors?path='
  + encodeURIComponent(VISITOR_PATH) + '&label=Visitors&countColor=%232ea44f'

function readCache(key) {
  try {
    const cached = JSON.parse(sessionStorage.getItem(key))
    if (cached && Date.now() - cached.at < CACHE_MS) return cached.value
  } catch {
    // no cache
  }
  return null
}

function writeCache(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), value }))
  } catch {
    // fine for this visit
  }
}

let repoInflight = null
function fetchRepo() {
  if (!repoInflight) {
    repoInflight = fetch(`https://api.github.com/repos/${REPO}`, {
      headers: { Accept: 'application/vnd.github+json' },
    }).then((res) => {
      if (!res.ok) throw new Error(`GitHub ${res.status}`)
      return res.json()
    }).then((repo) => ({ stars: repo.stargazers_count, pushedAt: repo.pushed_at }))
      .catch((error) => {
        repoInflight = null
        throw error
      })
  }
  return repoInflight
}

let visitorInflight = null
function fetchVisitors() {
  if (!visitorInflight) {
    visitorInflight = fetch(VISITOR_URL, { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(`Visitors ${res.status}`)
        return res.text()
      })
      .then((svg) => {
        // The badge puts the count in its <title> and aria-label: "VISITORS: 1,234".
        const title = svg.match(/<title>([^<]*)<\/title>/i)?.[1] || ''
        const digits = title.replace(/\D/g, '')
        if (!digits) throw new Error('Visitor count missing')
        return Number(digits)
      })
      .catch((error) => {
        visitorInflight = null
        throw error
      })
  }
  return visitorInflight
}

export default function useSiteStats() {
  const { latest, totalDownloads } = useReleases()
  const [stars, setStars] = useState(() => readCache(REPO_KEY))
  const [visitors, setVisitors] = useState(() => readCache(VISITOR_KEY))

  useEffect(() => {
    if (stars !== null) return undefined
    let alive = true
    fetchRepo().then((repo) => {
      if (!alive) return
      writeCache(REPO_KEY, repo.stars)
      setStars(repo.stars)
    }).catch(() => {
      // the card keeps its dash
    })
    return () => {
      alive = false
    }
  }, [stars])

  useEffect(() => {
    if (visitors !== null) return undefined
    let alive = true
    fetchVisitors().then((count) => {
      if (!alive) return
      writeCache(VISITOR_KEY, count)
      setVisitors(count)
    }).catch(() => {
      // the card keeps its dash
    })
    return () => {
      alive = false
    }
  }, [visitors])

  const daysSinceUpdate = latest?.date
    ? Math.max(0, Math.floor((Date.now() - new Date(latest.date).getTime()) / 86400000))
    : null

  return {
    visitors,
    stars,
    downloads: totalDownloads,
    daysSinceUpdate,
    latestTag: latest?.tag || '',
  }
}
