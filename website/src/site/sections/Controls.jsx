import { useLocale } from '../Locale.jsx'
// The controls: a controller drawing whose buttons light up with the row under the pointer (and
// the other way round), and the keys that drive the live menu on this page.
import { usePlatform } from '../Platform.jsx'
import { useState } from 'react'
import { useLiveMenu } from '../live/LiveMenu.jsx'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import { SiteIcon } from '../ui/icons.jsx'
import { FaceButton } from '../../menu/Glyphs.jsx'
import './controls.css'

const ROWS = [
  { keys: ['L3', 'R3', 'L1', 'R1'], combo: true, title: 'Open / close the menu', sub: 'Press all four together. Changeable under Info & Display → Change menu buttons.' },
  { keys: ['L1', 'R1'], title: 'Change category', sub: 'Player, Weapons, Vehicles …' },
  { keys: ['UP', 'DOWN'], title: 'Select a row' },
  { keys: ['CROSS'], title: 'Confirm, toggle, open a submenu' },
  { keys: ['CIRCLE'], title: 'Back', sub: 'On the top level: close the menu.' },
  { keys: ['LEFT', 'RIGHT'], title: 'Change values and choices' },
  { keys: ['RIGHT'], title: 'Show the buttons of a feature', sub: 'D-pad → on e.g. no clip, freecam or animal control.' },
  { keys: ['L2', 'R2'], title: 'Next letter in long lists' },
  { keys: ['LEFT'], hold: true, title: 'Hold for 1 second: all mods off' },
]

const PC_KEYS = [
  ['Open / close', 'F5', 'LS + RS + LB + RB', 'L3 + R3 + L1 + R1'],
  ['Change category', 'Q / E or Page ↑ / ↓', 'LB / RB', 'L1 / R1'],
  ['Select a row', '↑ / ↓', 'D-pad ↑ / ↓', 'D-pad ↑ / ↓'],
  ['Change a value', '← / →', 'D-pad ← / →', 'D-pad ← / →'],
  ['Confirm or toggle', 'Enter', 'A', '✕'],
  ['Back', 'Esc or Backspace', 'B', '◯'],
  ['Camera distance after model change', 'V', 'RS twice', 'R3 twice'],
  ['Dive / rise as an animal', 'Q / E', 'LB / RB', 'L1 / R1'],
]

function PcControls() {
  const { tx } = useLocale()
  const [device, setDevice] = useState(0)
  return (
    <div className="ct-pc glass-card">
      <div role="group" aria-label={tx("Input device")} className="ct-devices">
        {['Keyboard', 'Xbox', 'PlayStation'].map((name, i) => (
          <button type="button" key={name} aria-pressed={i === device} onClick={() => setDevice(i)}>
            <SiteIcon name={['keyboard', 'gamepad', 'playstation'][i]} size={18} /> {tx(name)}
          </button>
        ))}
      </div>
      <dl>
        {PC_KEYS.map(([name, ...keys]) => (
          <div key={name}><dt>{tx(name)}</dt><dd><kbd className="kbd">{tx(keys[device])}</kbd></dd></div>
        ))}
      </dl>
    </div>
  )
}

const WEB_KEYS = [
  { keys: ['↑', '↓'], text: 'select a row', alt: 'mouse wheel' },
  { keys: ['←'], text: 'change a value' },
  { keys: ['→'], text: 'unfold / show buttons' },
  { keys: ['Enter', 'Space'], text: 'confirm, toggle, open' },
  { keys: ['Esc', '⌫'], text: 'back' },
  { keys: ['Q', 'E'], text: 'change category' },
  { keys: ['[', ']'], text: 'next letter' },
  { keys: ['M'], text: 'open / close' },
]

const ARROW = { UP: 'dpad-up', DOWN: 'dpad-down', LEFT: 'dpad-left', RIGHT: 'dpad-right' }
const FACE = { CROSS: 'cross', CIRCLE: 'circle', SQUARE: 'square', TRIANGLE: 'triangle' }

function KeyChip({ k }) {
  if (FACE[k]) return <span className="ct-chip-face"><FaceButton kind={FACE[k]} size={24} /></span>
  if (ARROW[k]) {
    const rot = { UP: 0, RIGHT: 90, DOWN: 180, LEFT: 270 }[k]
    return (
      <span className="ct-chip-dpad" aria-label={`D-pad ${k.toLowerCase()}`}>
        <svg viewBox="0 0 24 24" width="16" height="16" style={{ transform: `rotate(${rot}deg)` }} aria-hidden="true">
          <path d="M12 4 19 13H5z" fill="currentColor" />
        </svg>
      </span>
    )
  }
  return <span className="ct-chip-key">{k}</span>
}

// --- the controller ----------------------------------------------------------------------------
function Pad({ lit, onHover }) {
  const { tx } = useLocale()
  const on = (id) => (lit.has(id) ? 'is-lit' : '')
  const hover = (id) => ({ onPointerEnter: () => onHover(id), onPointerLeave: () => onHover(null) })
  const face = [
    { id: 'TRIANGLE', cx: 452, cy: 116 },
    { id: 'CIRCLE', cx: 490, cy: 154 },
    { id: 'CROSS', cx: 452, cy: 192 },
    { id: 'SQUARE', cx: 414, cy: 154 },
  ]
  const dpad = [
    { id: 'UP', d: 'M138 104h24v30l-12 12-12-12z' },
    { id: 'DOWN', d: 'M138 204h24v-30l-12-12-12 12z' },
    { id: 'LEFT', d: 'M100 142v24h30l12-12-12-12z' },
    { id: 'RIGHT', d: 'M200 142v24h-30l-12-12 12-12z' },
  ]
  return (
    <svg viewBox="0 0 600 390" className="ct-pad" role="img" aria-label={tx("Controller layout")}>
      <defs>
        <linearGradient id="ct-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1630" />
          <stop offset="1" stopColor="#120914" />
        </linearGradient>
        <radialGradient id="ct-lit" cx="50%" cy="40%" r="70%">
          <stop offset="0" stopColor="#ff6fb1" />
          <stop offset="1" stopColor="#c3006a" />
        </radialGradient>
      </defs>
      {/* shoulders */}
      <g className={`ct-part ${on('L2')}`} {...hover('L2')}>
        <rect x="118" y="14" width="96" height="34" rx="14" />
        <text x="166" y="36">L2</text>
      </g>
      <g className={`ct-part ${on('R2')}`} {...hover('R2')}>
        <rect x="386" y="14" width="96" height="34" rx="14" />
        <text x="434" y="36">R2</text>
      </g>
      <g className={`ct-part ${on('L1')}`} {...hover('L1')}>
        <rect x="110" y="52" width="112" height="22" rx="10" />
        <text x="166" y="68">L1</text>
      </g>
      <g className={`ct-part ${on('R1')}`} {...hover('R1')}>
        <rect x="378" y="52" width="112" height="22" rx="10" />
        <text x="434" y="68">R1</text>
      </g>
      {/* body */}
      <path className="ct-body" d="M150 76c-44 0-72 22-82 62L28 296c-12 48 18 82 58 74 32-7 50-38 76-76l30-44h216l30 44c26 38 44 69 76 76 40 8 70-26 58-74l-40-158c-10-40-38-62-82-62z" />
      {/* touchpad */}
      <rect className="ct-touch" x="226" y="86" width="148" height="92" rx="16" />
      <circle className="ct-small" cx="206" cy="100" r="7" />
      <circle className="ct-small" cx="394" cy="100" r="7" />
      <path className="ct-lightbar" d="M232 84h136" />
      {/* d-pad */}
      {dpad.map((b) => (
        <path key={b.id} d={b.d} className={`ct-part ct-dpad ${on(b.id)}`} {...hover(b.id)} />
      ))}
      {/* face buttons */}
      {face.map((b) => (
        <g key={b.id} className={`ct-part ct-face ${on(b.id)}`} {...hover(b.id)}>
          <circle cx={b.cx} cy={b.cy} r="19" />
          <g transform={`translate(${b.cx} ${b.cy})`} className="ct-symbol">
            {b.id === 'CROSS' && <path d="M-7-7 7 7M-7 7 7-7" />}
            {b.id === 'CIRCLE' && <circle r="7" />}
            {b.id === 'SQUARE' && <rect x="-6.5" y="-6.5" width="13" height="13" />}
            {b.id === 'TRIANGLE' && <path d="M0-8 7.5 5h-15z" />}
          </g>
        </g>
      ))}
      {/* sticks */}
      {[{ id: 'L3', cx: 222, cy: 232 }, { id: 'R3', cx: 378, cy: 232 }].map((s) => (
        <g key={s.id} className={`ct-part ct-stick ${on(s.id)}`} {...hover(s.id)}>
          <circle cx={s.cx} cy={s.cy} r="34" className="ct-stick-ring" />
          <circle cx={s.cx} cy={s.cy} r="22" />
          <text x={s.cx} y={s.cy + 5}>{s.id}</text>
        </g>
      ))}
    </svg>
  )
}

export default function Controls() {
  const { tx } = useLocale()
  const { pc } = usePlatform()
  const [row, setRow] = useState(-1)
  const [button, setButton] = useState(null)
  const { openCategory } = useLiveMenu()

  const lit = new Set(row >= 0 ? ROWS[row].keys : button ? [button] : [])
  const rowLit = (i) => row === i || (button && ROWS[i].keys.includes(button))

  return (
    <Section
      id="controls"
      eyebrow={tx("Controls")}
      title={pc ? tx("PC (XBOX) controls") : tx("PS5 controls")}
      intro={pc ? tx("Choose your keyboard, Xbox controller, DualSense or DualShock 4 to see the in-game controls.") : tx("Point at a row to see its buttons, or at a button to see what it does.")}
    >
      {pc ? <PcControls /> : <div className="ct-grid">
        <Reveal from="scale" className="ct-pad-wrap">
          <div className="ct-pad-glow" aria-hidden="true" />
          <Pad lit={lit} onHover={setButton} />
          <p className="ct-pad-hint">
            {row >= 0 ? tx(ROWS[row].title) : button ? `${button.replace(/^(UP|DOWN|LEFT|RIGHT)$/, 'D-pad $1').toLowerCase()}` : tx("Point at a row or a button")}
          </p>
        </Reveal>

        <ul className="ct-rows" onPointerLeave={() => setRow(-1)}>
          {ROWS.map((r, i) => (
            <Reveal as="li" key={r.title} index={i} stagger={45} from="right"
              className={`ct-row ${rowLit(i) ? 'is-lit' : ''}`}
              onPointerEnter={() => setRow(i)}
              onFocus={() => setRow(i)}
              onBlur={() => setRow(-1)}
              tabIndex={0}
            >
              <span className="ct-keys">
                {r.keys.map((k, j) => (
                  <span key={k} className="ct-key-wrap">
                    {j > 0 && <i>{r.combo ? '+' : '/'}</i>}
                    <KeyChip k={k} />
                  </span>
                ))}
                {r.hold && <span className="ct-hold">{tx("1 s")}</span>}
              </span>
              <span className="ct-row-text">
                <b>{tx(r.title)}</b>
                {r.sub && <small>{tx(r.sub)}</small>}
              </span>
            </Reveal>
          ))}
        </ul>
      </div>}

      <Reveal className="ct-web glass-card">
        <div className="ct-web-head">
          <span className="ct-web-icon"><SiteIcon name="keyboard" size={26} /></span>
          <div>
            <h3>{tx("Try it on this page")}</h3>
            <p>{tx("The live menu at the top takes your keyboard (after a click on it), the mouse – or any controller you plug in.")}</p>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => openCategory('Player')}>
            <span className="dot-live" /> {tx("Use the live menu")}
          </button>
        </div>
        <ul className="ct-web-keys">
          {WEB_KEYS.map((w) => (
            <li key={w.text}>
              <span>{w.keys.map((k) => <kbd key={k} className="kbd">{k}</kbd>)}</span>
              <small>{w.keys[0] === '→' ? tx("increase a value / show buttons") : tx(w.text)}{w.alt ? ` · ${tx(w.alt)}` : ''}</small>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
