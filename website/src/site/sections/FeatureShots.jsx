import { useState } from 'react'
import { useLocale } from '../Locale.jsx'
import { useSpotlightMotion } from './Spotlights.jsx'
import './wildlife.css'

export default function FeatureShots({ name, stage, shots, children }) {
  const { tx } = useLocale()
  const card = useSpotlightMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const shot = shots[index]

  return (
    <article id={name} ref={card} className={name} data-shot={shot.id} data-paused={paused}>
      {stage}
      <div className="sc-copy">
        {children}
        <div className="wild-controls">
          {shots.map(({ id, label, thumbnail }, i) => (
            <button type="button" key={id} aria-pressed={i === index} onClick={() => setIndex(i)}>
              <span>{thumbnail}</span>{tx(label)}
            </button>
          ))}
          <button type="button" className="wild-toggle" aria-label={tx(paused ? 'Resume animation' : 'Pause animation')}
            onClick={() => setPaused(!paused)}>
            <svg viewBox="0 0 44 44" aria-hidden="true">
              <circle key={shot.id} cx="22" cy="22" r="20" pathLength="100"
                onAnimationEnd={() => setIndex((index + 1) % shots.length)} />
              <path d={paused ? 'M17 13L31 22L17 31Z' : 'M16 14H20V30H16ZM24 14H28V30H24Z'} />
            </svg>
          </button>
        </div>
      </div>
    </article>
  )
}
