import { useState } from 'react'
import { useLocale } from '../Locale.jsx'
import './spotlights.css'

function Cruiser() {
  return (
    <svg className="cruiser" viewBox="0 0 600 360" aria-hidden="true">
      <defs>
        <linearGradient id="hood" x2="0" y2="1">
          <stop stopColor="#8291c2"/><stop offset=".34" stopColor="#283558"/><stop offset="1" stopColor="#070818"/>
        </linearGradient>
        <linearGradient id="glass">
          <stop stopColor="#2365c2"/><stop offset=".52" stopColor="#111128"/><stop offset="1" stopColor="#a62858"/>
        </linearGradient>
      </defs>
      <ellipse cx="300" cy="298" rx="257" ry="25" fill="#030411"/>
      <g className="patrol-body">
        <path fill="#060815" stroke="#969cc9" strokeWidth="3" d="M92 288V168L145 126 186 63Q300 47 414 63L455 126 508 168V288L460 293V280H140V293Z"/>
        <path fill="url(#glass)" d="M158 128 191 70Q300 56 409 70L442 128Z"/>
        <path fill="#eaeeff" opacity=".17" d="M199 70L143 150H184L247 66H262L203 150H215L278 64Z"/>
        <path fill="url(#hood)" d="M91 166L151 126H449L509 166 480 185H120Z"/>
        <path fill="#121324" d="M180 133H420L394 153H206Z"/>
        <path fill="#030411" d="M174 176H426L401 217H199Z"/>
        {[184,193,202,211].map(y => <path key={y} stroke="#404664" strokeWidth="3" d={`M204 ${y}h192`}/>)}
        <path fill="url(#hood)" d="M88 215L176 220 202 231H398L424 220 512 215V262L465 271H135L88 262Z"/>
        <text x="300" y="257" fontWeight="900" fontSize="26" letterSpacing="7" textAnchor="middle" fill="white">POLICE</text>
        {['blue','red'].map((side,i) => (
          <g key={side} transform={i ? 'translate(600 0) scale(-1 1)' : undefined}>
            <path fill="#14152c" stroke="#8d94b2" d="M151 127L127 101H84Q76 126 109 126Z"/>
            <path fill="#edf8ff" className="headlamp" d="M98 174L174 180 189 205 113 198Z"/>
            <path stroke="#effaff" strokeWidth="5" d="M110 239l49 6"/>
            <g className={side + ' siren'}>
              <rect x="202" width="95" y="42" height="14" rx="4"/>
              <rect x="220" y="40" width="57" height="6" fill="white"/>
              <path d="M112 156L215 129H258L168 146Z" opacity=".65"/>
              <rect x="229" y="191" width="39" height="8" rx="2"/>
              <path opacity=".6" d="M68 314L232 305 184 329 35 340Z"/>
            </g>
          </g>
        ))}
      </g>
    </svg>
  )
}

export function Patrol() {
  const { tx } = useLocale()
  return (
    <article className="patrol" id="police">
      <div className="patrol-art" aria-hidden="true"><Cruiser /></div>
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
