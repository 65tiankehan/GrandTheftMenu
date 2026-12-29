// Toasts under the top bar: confirmations (downloads, the star button) at once, and one hint about
// the menu every one to two minutes. Only one is on screen at a time.
import { useEffect, useRef, useState } from 'react'
import { useLocale } from '../Locale.jsx'
import useReleases from '../lib/useReleases.js'
import { STATS } from '../content/generated.js'
import { REPO_URL } from '../content/links.js'
import { notify, onToast } from './toast.js'
import { SiteIcon } from './icons.jsx'
import './toaster.css'

const FIRST_MS = 30000
const MIN_MS = 60000
const MAX_MS = 120000
const RETRY_MS = 10000
const SHOW_MS = 9000
const PROMOS = ['release', 'customize', 'police', 'sounds', 'star', 'versions', 'updated', 'characters']
const NO_STAR = 'gtm-site-no-star-toast'

function starMuted() {
  try {
    return localStorage.getItem(NO_STAR) === '1'
  } catch {
    return false
  }
}

function muteStar() {
  try {
    localStorage.setItem(NO_STAR, '1')
  } catch { /* for this visit only */ }
}

function ago(date, language) {
  const seconds = (Date.now() - new Date(date).getTime()) / 1000
  if (!Number.isFinite(seconds)) return null
  const [unit, size] = seconds < 3600 ? ['minute', 60] : seconds < 86400 ? ['hour', 3600] : ['day', 86400]
  return new Intl.RelativeTimeFormat(language, { numeric: 'always' })
    .format(-Math.max(1, Math.floor(seconds / size)), unit)
}

export default function Toaster() {
  const { tx, language, formatNumber } = useLocale()
  const { latest } = useReleases()
  const [toast, setToast] = useState(null)
  const [held, setHeld] = useState(false)
  const busy = useRef(false)
  const next = useRef(0)
  busy.current = !!toast

  useEffect(() => onToast((t) => {
    setHeld(false)
    setToast({ ...t, key: Date.now() })
  }), [])

  // The hints, in turn. They wait while the tab is hidden or something else wants attention.
  useEffect(() => {
    let timer
    const tick = () => {
      if (document.hidden || busy.current || document.querySelector('dialog[open], .dl-progress')) {
        timer = setTimeout(tick, RETRY_MS)
        return
      }
      let id = PROMOS[next.current++ % PROMOS.length]
      if (id === 'star' && starMuted()) id = PROMOS[next.current++ % PROMOS.length]
      notify({ promo: id })
      timer = setTimeout(tick, MIN_MS + Math.random() * (MAX_MS - MIN_MS))
    }
    timer = setTimeout(tick, FIRST_MS)
    return () => clearTimeout(timer)
  }, [])

  // Goes away by itself; stays while the pointer or the keyboard is on it, and the clock only runs
  // while the tab is visible (the star hint must still be there when the visitor comes back).
  useEffect(() => {
    if (!toast || held) return undefined
    let timer
    const arm = () => {
      clearTimeout(timer)
      if (!document.hidden) timer = setTimeout(() => setToast(null), SHOW_MS)
    }
    arm()
    document.addEventListener('visibilitychange', arm)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', arm)
    }
  }, [toast, held])

  const content = toast && build(toast)

  function build(t) {
    if (!t.promo) {
      return {
        icon: t.icon || 'check', title: tx(t.title), name: t.name, text: tx(t.text),
        action: t.action && { ...t.action, label: tx(t.action.label) },
      }
    }
    const updated = latest?.date && ago(latest.date, language)
    switch (t.promo) {
      case 'release':
        return latest && {
          icon: 'sparkles', title: latest.tag + ' ' + tx('is out now!'), text: tx('For PC (XBOX) and PS5.'),
          action: { label: tx('Get it here'), href: '#download' },
        }
      case 'customize':
        return {
          icon: 'sparkles', title: tx('Tune your car!'), text: tx('Paint, parts, neon and window tint.'),
          action: { label: tx('Get it here'), href: '#download' },
        }
      case 'sounds':
        return {
          icon: 'zap', title: tx('Superpowers with sound'), text: tx('Heat vision, blasts and flight can now be heard.'),
          action: { label: tx('Try it now'), href: '#superpowers' },
        }
      case 'versions':
        return {
          icon: 'playstation', title: tx('PS5 01.003.001 is supported'), text: tx('Pick your game version in the downloads.'),
          action: { label: tx('Get it here'), href: '#download' },
        }
      case 'police':
        return {
          icon: 'shield', title: tx('Play a real police officer!'), text: tx('Make arrests and call in backup.'),
          action: { label: tx('Try it now'), href: '#police' },
        }
      case 'star':
        return {
          icon: 'heart', title: tx('Enjoying my menu?'), text: tx('Help me out and leave a star on GitHub') + ' <3',
          action: { label: tx('Give a star'), href: REPO_URL, external: true },
        }
      case 'updated':
        return updated && {
          icon: 'clock', title: tx('Updated') + ' ' + updated, name: latest.tag, text: tx('See what changed.'),
          action: { label: tx("What's new"), href: '#changelog' },
        }
      default:
        return {
          icon: 'zap', title: formatNumber(STATS['characters & animals']) + ' ' + tx('characters and animals'),
          text: tx('Become anyone in Leonida.'), action: { label: tx('Show me'), href: '#showcase' },
        }
    }
  }

  function dismiss() {
    if (toast.promo === 'star') muteStar()
    setToast(null)
  }

  return (
    <div className="toaster" role="status" aria-live="polite">
      {content && (
        <div className="toast" key={toast.key}
          onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
          <span className={`toast-icon is-${content.icon}`}><SiteIcon name={content.icon} size={20} /></span>
          <div className="toast-body">
            <b>{content.title}</b>
            {content.name && <em>{content.name}</em>}
            <span>{content.text}</span>
            {content.action && (
              <a className="toast-action" href={content.action.href}
                {...(content.action.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                onClick={dismiss}>
                {content.action.label} <SiteIcon name="arrowRight" size={14} />
              </a>
            )}
          </div>
          <button type="button" className="toast-close" aria-label={tx('Dismiss')} onClick={dismiss}>
            <SiteIcon name="x" size={16} />
          </button>
        </div>
      )}
    </div>
  )
}
