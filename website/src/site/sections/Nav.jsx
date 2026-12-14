import BugReport from "./BugReport.jsx"
import { LanguageSelect, useLocale } from '../Locale.jsx'
import { useEffect, useState } from 'react'
import { PlatformSwitch } from '../Platform.jsx'
import { REPO_URL } from '../content/links.js'
import Wordmark from '../ui/Wordmark.jsx'
import { notify } from '../ui/toast.js'
import { GitHubMark, SiteIcon } from '../ui/icons.jsx'
import './nav.css'

export const NAV_LINKS = [
  { id: 'features', label: 'Features' },
  { id: 'showcase', label: 'Highlights' },
  { id: 'download', label: 'Download' },
  { id: 'install', label: 'Install' },
  { id: 'controls', label: 'Controls' },
  { id: 'changelog', label: 'Changelog' },
  { id: 'contact', label: 'Contact' },
  { id: 'credits', label: 'Credits' },
]

function useScrollSpy(ids) {
  const [current, setCurrent] = useState('')
  useEffect(() => {
    const seen = new Map()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0))
      let best = ''
      let ratio = 0
      ids.forEach((id) => {
        const r = seen.get(id) || 0
        if (r > ratio) {
          ratio = r
          best = id
        }
      })
      setCurrent(best)
    }, { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.01, 0.2, 0.5, 1] })
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return current
}

const IDS = NAV_LINKS.map(l => l.id)

// GitHub cannot be starred from another site, so the star opens the repository and says where to click.
function starHint() {
  notify({ icon: 'star', title: 'One more click', text: 'Press "Star" at the top right of the GitHub page.' })
}

// Unfolds to the left on hover or focus, so the GitHub mark stays under the pointer.
function GitHubButton() {
  const { tx } = useLocale()
  return (
    <div className="gh">
      <div className="gh-pill">
        <a href={REPO_URL} target="_blank" rel="noreferrer noopener" className="gh-star" onClick={starHint}
          aria-label={tx('Star on GitHub')} title={tx('Star on GitHub')}>
          <SiteIcon name="star" size={17} />
        </a>
        <a href={REPO_URL} target="_blank" rel="noreferrer noopener" className="gh-link" aria-label={tx("GitHub repository")}>
          <span className="gh-label">GitHub</span>
          <GitHubMark size={20} />
        </a>
      </div>
    </div>
  )
}

export default function Nav() {
  const { tx } = useLocale()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const current = useScrollSpy(IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`site-nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="site-nav-inner">
        <div className="site-nav-identity">
          <a href="#top" className="site-nav-brand" onClick={() => setOpen(false)} aria-label={"GrandTheftMenu – " + tx("Back to top")}>
            <img src={`${import.meta.env.BASE_URL}ui/logo-v2.webp`} alt="" width={132} height={132} draggable={false} />
            <Wordmark />
          </a>
          <GitHubButton />
        </div>

        <nav className="site-nav-links" aria-label={tx("Sections")}>
          {NAV_LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={current === l.id ? 'is-current' : ''}>
              {tx(l.label)}
            </a>
          ))}
        </nav>

        <button type="button" className="site-nav-burger" aria-label={open ? tx("Close menu") : tx("Open menu")}
          aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <SiteIcon name={open ? 'x' : 'menu'} size={22} />
        </button>

        <div className="site-nav-end">
          <div className="site-nav-actions">
            <PlatformSwitch />
            <BugReport onOpen={() => setOpen(false)} />
          </div>
          <LanguageSelect />
        </div>
      </div>

      <div className="site-nav-drawer" hidden={!open}>
        {NAV_LINKS.map((l, i) => (
          <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} style={{ '--i': i }}
            className={current === l.id ? 'is-current' : ''}>
            {tx(l.label)}
            <SiteIcon name="arrowRight" size={18} />
          </a>
        ))}
        <a className="site-nav-mobile-github" href={REPO_URL} target="_blank" rel="noreferrer noopener" onClick={() => setOpen(false)}>
          GitHub <GitHubMark size={18} />
        </a>
        <a className="site-nav-mobile-github" href={REPO_URL} target="_blank" rel="noreferrer noopener"
          onClick={() => { setOpen(false); starHint() }}>
          {tx('Star on GitHub')} <SiteIcon name="star" size={18} />
        </a>
      </div>
    </header>
  )
}
