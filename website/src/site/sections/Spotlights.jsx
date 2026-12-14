import { useEffect, useRef, useState } from 'react'
import { useLocale } from '../Locale.jsx'
import './spotlights.css'

// The arrest photo (public/ui/arrest.webp, 1024 x 1024). The overlays are placed in percent of
// the photo: the light bar on the car roof, the officer's cigarette and his mouth.
function ArrestScene() {
  return (
    <div className="arrest">
      <img className="arrest-photo" src={import.meta.env.BASE_URL + 'ui/arrest.webp'} alt=""
        width={1024} height={1024} loading="lazy" decoding="async" draggable={false} />
      <span className="arrest-spill blue" />
      <span className="arrest-spill red" />
      <span className="arrest-bar blue" />
      <span className="arrest-bar red" />
      <svg className="arrest-filters" width="0" height="0" aria-hidden="true">
        <filter id="arrest-smoke-filter" x="-60%" y="-60%" width="220%" height="220%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03 0.08" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="16" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
      </svg>
      <span className="arrest-ember" />
      <span className="arrest-smoke from-tip">
        <i /><i /><i /><i /><i />
      </span>
      <span className="arrest-smoke from-mouth">
        <i /><i /><i />
      </span>
    </div>
  )
}

// Tilts the photo toward the pointer, as on the platform cards, and only animates while visible.
function usePatrolMotion() {
  const card = useRef(null)
  useEffect(() => {
    const el = card.current
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-live', e.isIntersecting), { threshold: 0.15 })
    io.observe(el)
    if (still) return () => io.disconnect()
    const move = (event) => {
      if (event.pointerType === 'touch') return
      const box = el.getBoundingClientRect()
      const x = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width))
      const y = Math.max(0, Math.min(1, (event.clientY - box.top) / box.height))
      el.style.setProperty('--tilt-x', (0.5 - y) * 6 + 'deg')
      el.style.setProperty('--tilt-y', (x - 0.5) * 8 + 'deg')
      el.style.setProperty('--drift', (0.5 - x) * 3 + '%')
    }
    const leave = () => ['--tilt-x', '--tilt-y', '--drift'].forEach((v) => el.style.removeProperty(v))
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      io.disconnect()
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])
  return card
}

export function Patrol() {
  const { tx } = useLocale()
  const card = usePatrolMotion()
  return (
    <article className="patrol" id="police" ref={card}>
      <div className="patrol-art" aria-hidden="true" />
      <div className="arrest-stage" aria-hidden="true"><ArrestScene /></div>
      <div className="sc-copy">
        <span className="sc-kicker"><strong>{tx('New')}</strong> {tx('Model Changer')}</span>
        <h3 className="sc-title">{tx('Good cop.')} <span>{tx('Bad cop.')}</span></h3>
        <h4>{tx('Play as a police officer.')}</h4>
        <p className="sc-text">{tx('Pick a police model to go on duty. Make arrests, call in backup or see what you can get away with when the wanted stars stay off.')}</p>
      </div>
    </article>
  )
}

const presets = [['Sunny', '12:00'], ['Sunset', '19:30'], ['Rain', '23:00']]

export function Weather() {
  const { tx } = useLocale()
  const [scene, setScene] = useState(1)
  return (
    <article className="sc-spot is-flipped">
      <div className="sc-copy">
        <span className="sc-kicker">{tx('World')}</span>
        <h3 className="sc-title">{tx('Make sunset last.')}</h3>
        <p className="sc-text">{tx('Set the hour and freeze the clock for a golden-hour drive. Switch to rain after dark and hold the weather for the whole ride.')}</p>
        <div className="sky-options">
          {presets.map(([label], i) => <button key={label} type="button" aria-pressed={i === scene} onClick={() => setScene(i)}>{tx(label)}</button>)}
        </div>
      </div>
      <div className="sky-view" data-scene={scene}>
        <div className="sky-photo" />
        {scene === 2 && <div className="sky-rain" />}
        <b>{presets[scene][1]}</b>
      </div>
    </article>
  )
}
