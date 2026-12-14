// Background music of the website: starts at 10 %, mutes with the speaker, and the volume slider
// opens on hover or focus. Browsers only let sound start after the visitor did something, so it
// waits for the first press, key or touch and then plays. The sound comes from the official
// YouTube upload of the track.
import { useEffect, useRef, useState } from 'react'
import { useLocale } from '../Locale.jsx'
import { createYouTubeAudio } from './youtubeAudio.js'
import './music.css'

const VIDEO = '5dPwBWvmcbQ'
const COOKIE = 'gtm_music'
const YEAR = 60 * 60 * 24 * 365
const DEFAULT_VOLUME = 0.1

// Mute and volume live in a cookie, so the choice holds on the next visit.
function readCookie() {
  const match = document.cookie.match(/(?:^|;\s*)gtm_music=([^;]*)/)
  if (!match) return null
  try {
    return JSON.parse(decodeURIComponent(match[1]))
  } catch {
    return null
  }
}

function writeCookie(value) {
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(value))}; max-age=${YEAR}; path=/; SameSite=Lax${secure}`
}

function remembered() {
  try {
    const saved = readCookie()
    const volume = Number(saved?.volume)
    return {
      muted: saved?.muted === true,
      volume: Number.isFinite(volume) ? Math.min(1, Math.max(0, volume)) : DEFAULT_VOLUME,
    }
  } catch {
    return { muted: false, volume: DEFAULT_VOLUME }
  }
}

export default function MusicPlayer() {
  const { tx } = useLocale()
  const [prefs, setPrefs] = useState(remembered)
  const [playing, setPlaying] = useState(false)
  const audio = useRef(null)
  const { muted, volume } = prefs
  const off = muted || volume === 0
  const percent = Math.round(volume * 100)
  const label = off ? tx('Unmute music') : tx('Mute music')

  // One player for the whole visit.
  useEffect(() => {
    audio.current = createYouTubeAudio(VIDEO, setPlaying)
    return () => {
      audio.current.destroy()
      audio.current = null
    }
  }, [])

  // The volume, and the choice kept for the next visit.
  useEffect(() => {
    if (audio.current) audio.current.volume = volume
    writeCookie({ muted, volume })
  }, [muted, volume])

  // Unmuted means playing, from the visitor's first gesture on. Until it runs, every further
  // gesture tries again.
  useEffect(() => {
    const a = audio.current
    if (!a) return undefined
    if (muted) {
      a.pause()
      return undefined
    }
    if (playing) return undefined
    const events = ['pointerdown', 'keydown', 'touchstart']
    const go = () => a.play()
    if (navigator.userActivation?.hasBeenActive) go()
    events.forEach((e) => window.addEventListener(e, go, { passive: true }))
    return () => events.forEach((e) => window.removeEventListener(e, go))
  }, [muted, playing])

  function toggle() {
    setPrefs((p) => (p.muted || p.volume === 0
      ? { muted: false, volume: p.volume === 0 ? DEFAULT_VOLUME : p.volume }
      : { ...p, muted: true }))
  }

  function slide(event) {
    const next = Number(event.target.value) / 100
    setPrefs({ muted: next === 0, volume: next })
  }

  return (
    <div className={`music ${off ? 'is-off' : ''} ${playing ? 'is-playing' : ''}`}>
      <button type="button" className="music-toggle" onClick={toggle} aria-label={label} title={label}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path className="music-speaker" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
          <path className="music-wave" d="M15.5 9a4 4 0 0 1 0 6" />
          <path className="music-wave" d="M18.5 6.5a7.5 7.5 0 0 1 0 11" />
          <path className="music-cross" d="M16 9.5l5 5m0-5-5 5" />
        </svg>
        <span className="music-eq" aria-hidden="true"><i /><i /><i /></span>
      </button>
      <div className="music-slider">
        <span className="music-percent" aria-hidden="true">{percent}%</span>
        <div className="music-track">
          <input type="range" min="0" max="100" step="1" value={percent} aria-label={tx('Music volume')}
            onChange={slide} style={{ '--v': percent + '%' }} />
        </div>
      </div>
    </div>
  )
}
