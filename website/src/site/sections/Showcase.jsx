import { useLocale } from '../Locale.jsx'
// Highlights: four spotlights, each with a visual made of the menu's own data -- the vehicle
// spawner with its preview card, the Model Changer, ViceTuner, and the interface itself.
import { useEffect, useState } from 'react'
import { PREVIEWS } from '../../menu/menuData.js'
import { usePlatform } from '../Platform.jsx'
import { CATALOGS, STATS } from '../content/generated.js'
import { VICETUNER_PORT, VICETUNER_URL } from '../content/links.js'
import { useLiveMenu } from '../live/LiveMenu.jsx'
import Section from '../ui/Section.jsx'
import Reveal, { useInView } from '../ui/Reveal.jsx'
import CountUp from '../ui/CountUp.jsx'
import MenuIcon from '../ui/MenuIcon.jsx'
import LightningFrame from '../ui/LightningFrame.jsx'
import usePointerGlow from '../ui/usePointerGlow.js'
import { SiteIcon } from '../ui/icons.jsx'
import { FaceButton } from '../../menu/Glyphs.jsx'
import './showcase.css'

const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// --- 1. vehicles ----------------------------------------------------------------------------------
const FEATURED = ['italirsx', 'cheetah2', 'banshee', 'infernus2', 'comet7', 'jugular', 'gauntlet5', 'tempesta',
  'thrax', 'cometretro', 'nightblade2', 'maverick', 'shamal', 'supervolito', 'toros', 'carbonizzare', 'vitello', 'neon']
const CARS = FEATURED.map((id) => ({ id, ...PREVIEWS[id] })).filter((c) => c.img)
const BAR_NAMES = { Speed: 'Speed', Acceleration: 'Acceleration', Braking: 'Braking', Handling: 'Handling' }
const vehicleClasses = catalogs => catalogs.filter((c) => c.path.startsWith('Vehicles / '))
  .map((c) => ({ name: c.path.slice('Vehicles / '.length), count: c.count }))

function PreviewCard({ car }) {
  const { tx } = useLocale()
  const glow = usePointerGlow({ tilt: 6 })
  return (
    <div ref={glow} className="sc-card glass-card has-rim">
      <LightningFrame radius={20} seed={9} speed={6} amplitude={1.6} />
      <div key={car.id} className="sc-card-pic">
        <img src={`${import.meta.env.BASE_URL}ui/vehicles/${car.img}`} alt={car.title} draggable={false} />
      </div>
      <div key={`${car.id}-t`} className="sc-card-body">
        <div className="sc-card-title">{car.title}</div>
        <div className="sc-card-sub">
          <span>{car.sub}</span>
          {car.line && <b>{car.line.replace('$ ', '$')}</b>}
        </div>
        {car.bars?.length > 0 && (
          <ul className="sc-bars">
            {car.bars.map(([name, v], i) => (
              <li key={name}>
                <span>{tx(BAR_NAMES[name] || name)}</span>
                <i><em style={{ '--v': Math.min(1, v / 255), '--i': i }} /></i>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function VehicleSpotlight() {
  const { tx } = useLocale()
  const { catalogs, vehicles, pc } = usePlatform()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [ref, inView] = useInView({ threshold: 0.2, once: false })
  useEffect(() => {
    if (!inView || paused || reduced()) return undefined
    const t = setInterval(() => setIndex((i) => (i + 1) % CARS.length), 3200)
    return () => clearInterval(t)
  }, [inView, paused])
  const car = CARS[index]

  return (
    <div ref={ref} className="sc-spot">
      <Reveal from="left" className="sc-copy">
        <span className="sc-kicker"><MenuIcon name="car" size={18} /> {tx("Vehicle spawner")}</span>
        <h3 className="sc-title">
          <CountUp to={vehicles} className="text-gradient" /> {tx("rides, one button away")}
        </h3>
        <p className="sc-text">
          {tx("Browse cars, bikes, aircraft and boats. Check the preview card for price and performance, then spawn a ride and tune it.")} {pc && tx("The handling editor is experimental on PC (XBOX).")}
        </p>
        <ul className="sc-classes">
          {vehicleClasses(catalogs).map((c) => (
            <li key={c.name}><span>{c.name}</span><b>{c.count}</b></li>
          ))}
        </ul>
      </Reveal>

      <Reveal from="right" className="sc-visual sc-visual-cars">
        <div className="sc-cars-stage" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
          <PreviewCard car={car} />
          <div className="sc-thumbs" role="listbox" aria-label={tx("Pick a vehicle")}>
            {CARS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="option"
                aria-selected={i === index}
                className={`sc-thumb ${i === index ? 'is-on' : ''}`}
                onClick={() => setIndex(i)}
                onFocus={() => setIndex(i)}
                title={c.title}
              >
                <img src={`${import.meta.env.BASE_URL}ui/vehicles/${c.img}`} alt="" loading="lazy" draggable={false} />
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  )
}

// --- 2. model changer ------------------------------------------------------------------------------
const clean = (s) => s.replace(/\s+[MF]\s+\d+$/, '').replace(/\s+\d+$/, '')
function namesOf(prefix, n) {
  const all = CATALOGS.filter((c) => c.path.startsWith(`Model Changer / ${prefix}`)).flatMap((c) => c.items).map(clean)
  return [...new Set(all)].slice(0, n)
}
const REELS = [
  { title: 'Birds', icon: 'parachute', names: namesOf('Birds', 18) },
  { title: 'Mammals', icon: 'sprint', names: namesOf('Mammals', 18) },
  { title: 'Story characters', icon: 'user', names: namesOf('Story characters', 18) },
]

function ModelSpotlight() {
  const { tx, formatNumber } = useLocale()
  const { pc } = usePlatform()
  return (
    <div className="sc-spot is-flipped">
      <Reveal from="right" className="sc-copy">
        <span className="sc-kicker"><MenuIcon name="swap" size={18} /> {tx("Model Changer")}</span>
        <h3 className="sc-title">
          {tx("Be anyone.")} <span className="text-gradient">{tx("Be anything.")}</span>
        </h3>
        <p className="sc-text">
          {tx("Choose from")} <b>{formatNumber(STATS['characters & animals'])} {tx("characters and animals")}</b>{tx(". Switch instantly, adjust the camera distance and return to your character whenever you like. Pick a bird to fly or a police model to try Police work.")}
        </p>
        <ul className="sc-keys">
          {pc ? <>
            <li><span className="sc-key">V</span> {tx("camera distance")}</li>
            <li><span className="sc-key">Q</span> {tx("dive")}</li>
            <li><span className="sc-key">E</span> {tx("rise")}</li>
          </> : <>
          <li><span className="sc-key">R2</span> {tx("attack")}</li>
          <li><span className="sc-face"><FaceButton kind="square" size={22} /></span> {tx("leap / take off")}</li>
          <li><span className="sc-face"><FaceButton kind="circle" size={22} /></span> {tx("glide down & land")}</li>
          <li><span className="sc-key">L1</span> {tx("birds drop droppings")}</li>
          </>}
        </ul>
      </Reveal>

      <Reveal from="left" className="sc-visual">
        <div className="sc-reels glass-card">
          {REELS.map((reel, r) => (
            <div key={tx(reel.title)} className="sc-reel" style={{ '--r': r }}>
              <div className="sc-reel-head">
                <MenuIcon name={reel.icon} size={15} />
                {tx(reel.title)}
              </div>
              <div className="sc-reel-window">
                <ul className="sc-reel-track">
                  {[...reel.names, ...reel.names].map((n, i) => <li key={i}>{n}</li>)}
                </ul>
              </div>
            </div>
          ))}
          <div className="sc-reel-line" aria-hidden="true" />
        </div>
      </Reveal>
    </div>
  )
}

// --- 3. vicetuner ------------------------------------------------------------------------------------
const STEPS = [30, 60, 120]
function FpsGauge() {
  const [ref, inView] = useInView({ threshold: 0.35, once: false })
  const [step, setStep] = useState(0)
  const [shown, setShown] = useState(30)
  useEffect(() => {
    if (!inView) return undefined
    if (reduced()) {
      setStep(2)
      return undefined
    }
    const t = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2400)
    return () => clearInterval(t)
  }, [inView])
  const target = STEPS[step]
  // the number runs to the new value
  useEffect(() => {
    let raf = 0
    const from = shown
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 900)
      setShown(Math.round(from + (target - from) * (1 - Math.pow(1 - t, 3))))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target])

  const max = 120
  const angle = -120 + (shown / max) * 240
  const arc = (shown / max) * 0.667   // the dial covers two thirds of the circle
  return (
    <div ref={ref} className="sc-gauge glass-card">
      <svg viewBox="-14 -16 228 196" className="sc-gauge-svg" aria-hidden="true">
        <defs>
          <linearGradient id="sc-gauge-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ff8a3d" />
            <stop offset="0.5" stopColor="#ff188b" />
            <stop offset="1" stopColor="#ff6894" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="78" className="sc-gauge-track" pathLength="1" strokeDasharray="0.667 1"
          transform="rotate(150 100 100)" />
        <circle cx="100" cy="100" r="78" className="sc-gauge-fill" pathLength="1" strokeDasharray={`${arc} 1`}
          transform="rotate(150 100 100)" />
        {[0, 30, 60, 90, 120].map((v) => {
          const a = ((-120 + (v / max) * 240 - 90) * Math.PI) / 180
          return (
            <g key={v}>
              <line x1={100 + Math.cos(a) * 89} y1={100 + Math.sin(a) * 89} x2={100 + Math.cos(a) * 95} y2={100 + Math.sin(a) * 95}
                className="sc-gauge-tick" />
              <text x={100 + Math.cos(a) * 106} y={100 + Math.sin(a) * 106 + 4} className="sc-gauge-label">{v}</text>
            </g>
          )
        })}
        <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: '100px 100px' }} className="sc-gauge-needle">
          <line x1="100" y1="100" x2="100" y2="40" />
          <circle cx="100" cy="100" r="6" />
        </g>
      </svg>
      <div className="sc-gauge-readout">
        <span className="sc-gauge-num">{shown}</span>
        <span className="sc-gauge-unit">FPS</span>
      </div>
      <div className="sc-gauge-modes">
        {['30 FPS', '60 FPS', '120 Hz + frame gen'].map((m, i) => (
          <span key={m} className={i === step ? 'is-on' : ''}>{m}</span>
        ))}
      </div>
    </div>
  )
}

function TunerSpotlight() {
  const { tx } = useLocale()
  const items = ['FPS unlock', '120 Hz', 'Frame generation', 'Auto HDMI VRR', 'FOV', 'Ultrawide', 'Weather fix']
  return (
    <div className="sc-spot">
      <Reveal from="left" className="sc-copy">
        <span className="sc-kicker"><MenuIcon name="gauge" size={18} /> {tx("ViceTuner built in")}</span>
        <h3 className="sc-title">
          {tx("Smoother Leonida,")} <span className="text-gradient">{tx("up to 120 Hz")}</span>
        </h3>
        <p className="sc-text">
          <code className="site-code">GTM_Loader.elf</code> {tx("starts")}{' '}
          <a href={VICETUNER_URL} target="_blank" rel="noreferrer noopener" className="site-link">ViceTuner</a> {tx("by HSgod alongside the menu. Set it in a browser at")} <code className="site-code">http://&lt;PS5-IP&gt;:{VICETUNER_PORT}</code> {tx("or right in the game, in its own")} <b>PATCHES</b> {tx("settings tab – both always show the same values. Frame generation comes in two modes:")} <b>Smooth</b> {tx("and")} <b>Low latency</b>.
        </p>
        <ul className="sc-list">
          {items.map((t) => <li key={t}><SiteIcon name="check" size={16} stroke={2.6} />{tx(t)}</li>)}
        </ul>
      </Reveal>
      <Reveal from="right" className="sc-visual">
        <FpsGauge />
      </Reveal>
    </div>
  )
}

// --- 4. interface ------------------------------------------------------------------------------------
function InterfaceSpotlight() {
  const { tx } = useLocale()
  const { undock, mode } = useLiveMenu()
  const { pc } = usePlatform()
  const cards = pc ? [
    { icon: 'monitor', title: 'Windows', text: 'Use LarpCity or Vodka with the supported Xbox Series build.' },
    { icon: 'keyboard', title: 'Keyboard', text: 'Press F5 in story mode. Navigate with the arrow keys and switch categories with Q and E.' },
    { icon: 'gamepad', title: 'Controller', text: 'Play with an Xbox controller, DualSense or DualShock 4.' },
    { icon: 'globe', title: 'English', text: 'The PC (XBOX) menu is available in English. German is available on PS5.' },
  ] : [
    { icon: 'monitor', title: 'Native 4K', text: 'Sharp glass interface at the console’s full resolution, with picture previews.' },
    { icon: 'globe', title: 'English & Deutsch', text: 'Every row, explanation and notification – switch any time under Info & Display.' },
    { icon: 'info', title: 'Explains itself', text: 'Every row says what it does; D-pad → on a feature shows its buttons.' },
    { icon: 'gamepad', title: 'Your buttons', text: 'Opens with L3 + R3 + L1 + R1 – or record your own combination.' },
  ]
  return (
    <div className="sc-ui">
      <Reveal className="sc-ui-head">
        <span className="sc-kicker"><MenuIcon name="star" size={18} /> {tx("The interface")}</span>
        <h3 className="sc-title">{tx("Try the interactive preview")}</h3>
        <p className="sc-text">
          {tx("Explore the menu in the browser without changing anything in your game. Click it, use your keyboard or a controller, or take it with you while you read.")}
        </p>
        <button type="button" className="btn btn-primary" onClick={() => (mode === 'docked' ? undock() : window.scrollTo({ top: 0, behavior: 'smooth' }))}>
          <SiteIcon name="undock" size={18} stroke={2.2} />
          {mode === 'docked' ? tx("Undock the live menu") : tx("Back to the top")}
        </button>
      </Reveal>
      <div className="sc-ui-grid">
        {cards.map((c, i) => (
          <Reveal key={c.title} index={i} stagger={90} from="scale">
            <div className="sc-ui-card glass-card is-interactive has-rim">
              <SiteIcon name={c.icon} size={26} />
              <h4>{tx(c.title)}</h4>
              <p>{tx(c.text)}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

export default function Showcase() {
  const { tx } = useLocale()
  const { pc } = usePlatform()
  return (
    <Section
      id="showcase"
      eyebrow={tx("Highlights")}
      title={tx("Made for the story")}
      intro={tx("A few of the things people open the menu for first.")}
      className="sc"
    >
      <div className="sc-spots">
        <VehicleSpotlight />
        <ModelSpotlight />
        {!pc && <TunerSpotlight />}
      </div>
      <InterfaceSpotlight />
    </Section>
  )
}
