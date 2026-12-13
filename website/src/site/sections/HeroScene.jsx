// The hero's backdrop: Leonida at dusk, drawn, not photographed. It is what the menu's glass sits
// on and blurs, the way it blurs the game in the real thing.
//
// Layers, back to front: sky, stars, a striped sun, a far and a near skyline with windows that
// flicker, palms, a neon grid that runs towards the viewer, haze, sparks. The layers drift with the
// pointer (parallax) by different amounts. Everything is generated from fixed seeds, so the picture
// is the same on every visit, and all motion is CSS.
import { memo, useEffect, useRef } from 'react'

function random(seed) {
  let s = (seed * 2654435761) >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

const f = (n) => n.toFixed(1)

// --- skyline ------------------------------------------------------------------------------------
function skyline(seed, { width, height, min, max, gapMax, peak, windows }) {
  const rnd = random(seed)
  const blocks = []
  const lights = []
  let x = -20
  while (x < width + 20) {
    const w = 26 + rnd() * 70
    // taller towards the "downtown" peak
    const near = Math.exp(-(((x - peak * width) / (width * 0.18)) ** 2))
    const h = min + rnd() * (max - min) * (0.45 + 0.55 * near)
    const top = height - h
    blocks.push({ x, w, top, antenna: rnd() < 0.18 ? 8 + rnd() * 26 : 0, step: rnd() < 0.3 ? 4 + rnd() * 12 : 0 })
    if (windows) {
      for (let wy = top + 10; wy < height - 8; wy += 11) {
        for (let wx = x + 6; wx < x + w - 6; wx += 9) {
          const r = rnd()
          if (r < 0.16) lights.push({ x: wx, y: wy, tw: r < 0.025, warm: rnd() < 0.7, d: rnd() })
        }
      }
    }
    x += w + rnd() * gapMax
  }
  const d = blocks.map((b) => {
    let p = `M${f(b.x)} ${height}V${f(b.top + b.step)}`
    if (b.step) p += `H${f(b.x + b.w * 0.2)}V${f(b.top)}H${f(b.x + b.w * 0.8)}V${f(b.top + b.step)}`
    p += `H${f(b.x + b.w)}V${height}Z`
    if (b.antenna) {
      const ax = b.x + b.w / 2
      p += `M${f(ax - 1)} ${f(b.top)}V${f(b.top - b.antenna)}H${f(ax + 1)}V${f(b.top)}Z`
    }
    return p
  }).join('')
  return { d, lights, beacons: blocks.filter((b) => b.antenna > 18).map((b) => ({ x: b.x + b.w / 2, y: b.top - b.antenna })) }
}

const FAR = skyline(11, { width: 1600, height: 300, min: 30, max: 170, gapMax: 6, peak: 0.66, windows: false })
const NEAR = skyline(29, { width: 1600, height: 300, min: 18, max: 230, gapMax: 22, peak: 0.7, windows: true })

// --- palms ----------------------------------------------------------------------------------------
function quad(p0, p1, p2, t) {
  const u = 1 - t
  return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]
}
function quadTangent(p0, p1, p2, t) {
  return [2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]), 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1])]
}
function ribbon(p0, p1, p2, widthAt, steps, serrate = 0) {
  const left = []
  const right = []
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps
    const [x, y] = quad(p0, p1, p2, t)
    const [tx, ty] = quadTangent(p0, p1, p2, t)
    const len = Math.hypot(tx, ty) || 1
    const nx = -ty / len
    const ny = tx / len
    const w = widthAt(t)
    const cut = serrate && i % 2 ? serrate : 1
    left.push([x + nx * w, y + ny * w])
    right.push([x - nx * w * cut, y - ny * w * cut])
  }
  const pts = [...left, ...right.reverse()]
  return `M${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z`
}

function palm({ x, ground, height, lean, size, seed }) {
  const rnd = random(seed)
  const base = [x, ground]
  const crown = [x + lean, ground - height]
  const ctrl = [x + lean * 0.15 - lean * 0.35, ground - height * 0.55]
  const trunk = ribbon(base, ctrl, crown, (t) => (7 - 3.5 * t) * size, 18)
  const fronds = []
  const angles = [-172, -150, -128, -102, -78, -52, -28, -8, 12]
  angles.forEach((deg) => {
    const a = ((deg + (rnd() - 0.5) * 14) * Math.PI) / 180
    const L = (70 + rnd() * 40) * size
    const dir = [Math.cos(a), Math.sin(a)]
    const droop = L * (0.35 + 0.35 * Math.abs(Math.cos(a)))
    const end = [crown[0] + dir[0] * L, crown[1] + dir[1] * L * 0.6 + droop]
    const c = [crown[0] + dir[0] * L * 0.55, crown[1] + dir[1] * L * 0.55 - L * 0.18]
    fronds.push(ribbon(crown, c, end, (t) => Math.sin(Math.PI * Math.min(1, t * 1.15)) ** 0.7 * 7.5 * size, 16, 0.25))
  })
  // a few coconuts
  const nuts = [0, 1, 2].map((i) => `M${f(crown[0] - 5 * size + i * 4.5 * size)} ${f(crown[1] + 4 * size)}a${f(3.2 * size)} ${f(3.2 * size)} 0 1 0 0.1 0Z`)
  return trunk + fronds.join('') + nuts.join('')
}

const PALMS_LEFT = [
  palm({ x: 70, ground: 600, height: 380, lean: 46, size: 1.35, seed: 3 }),
  palm({ x: 190, ground: 600, height: 300, lean: -30, size: 1.1, seed: 8 }),
  palm({ x: 300, ground: 600, height: 225, lean: 26, size: 0.9, seed: 15 }),
].join('')
const PALMS_RIGHT = [
  palm({ x: 1540, ground: 600, height: 400, lean: -52, size: 1.4, seed: 21 }),
  palm({ x: 1440, ground: 600, height: 285, lean: 34, size: 1.05, seed: 34 }),
].join('')

// --- sparks ---------------------------------------------------------------------------------------
const SPARKS = (() => {
  const rnd = random(77)
  return Array.from({ length: 26 }, () => ({
    left: `${(rnd() * 100).toFixed(2)}%`,
    bottom: `${(rnd() * 40).toFixed(2)}%`,
    size: 1.5 + rnd() * 2.5,
    dur: 7 + rnd() * 9,
    delay: -rnd() * 16,
    drift: (rnd() - 0.5) * 120,
  }))
})()
const STARS = (() => {
  const rnd = random(5)
  return Array.from({ length: 70 }, () => ({
    x: rnd() * 100, y: rnd() * 48, r: rnd() < 0.15 ? 1.6 : 0.9, d: rnd() * 6, o: 0.35 + rnd() * 0.6,
  }))
})()

function HeroScene() {
  const ref = useRef(null)

  // Parallax: the pointer's place over the hero, -1 .. 1, as --px / --py.
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined
    const hero = el.parentElement
    let raf = 0
    let tx = 0
    let ty = 0
    let x = 0
    let y = 0
    const step = () => {
      x += (tx - x) * 0.06
      y += (ty - y) * 0.06
      el.style.setProperty('--px', x.toFixed(4))
      el.style.setProperty('--py', y.toFixed(4))
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(step) : 0
    }
    const onMove = (e) => {
      const r = hero.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width) * 2 - 1
      ty = ((e.clientY - r.top) / r.height) * 2 - 1
      if (!raf) raf = requestAnimationFrame(step)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} className="hero-scene" aria-hidden="true">
      <div className="hero-sky" />
      <svg className="hero-layer hero-stars" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ '--depth': 4 }}>
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r * 0.09} fill="#fff" opacity={s.o}
            style={{ animationDelay: `${-s.d}s` }} />
        ))}
      </svg>
      <div className="hero-layer hero-streak" style={{ '--depth': 6 }} />
      <div className="hero-layer hero-sun-wrap" style={{ '--depth': 10 }}>
        <div className="hero-sun-glow" />
        <div className="hero-sun" />
      </div>
      <div className="hero-layer hero-clouds" style={{ '--depth': 14 }} />
      <svg className="hero-layer hero-skyline hero-skyline-far" viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice" style={{ '--depth': 18 }}>
        <defs>
          <linearGradient id="hero-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a1652" />
            <stop offset="1" stopColor="#2a0b30" />
          </linearGradient>
        </defs>
        <path d={FAR.d} fill="url(#hero-far)" />
      </svg>
      <svg className="hero-layer hero-skyline hero-skyline-near" viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice" style={{ '--depth': 26 }}>
        <defs>
          <linearGradient id="hero-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d0822" />
            <stop offset="1" stopColor="#0c0410" />
          </linearGradient>
        </defs>
        <path d={NEAR.d} fill="url(#hero-near)" />
        {NEAR.lights.map((l, i) => (
          <rect key={i} x={l.x} y={l.y} width={3.2} height={5} rx={0.6}
            className={l.tw ? 'hero-window is-twinkle' : 'hero-window'}
            fill={l.warm ? '#ffc98a' : '#ff7ac0'} style={l.tw ? { animationDelay: `${(-l.d * 9).toFixed(2)}s` } : undefined} />
        ))}
        {NEAR.beacons.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={2.2} className="hero-beacon" style={{ animationDelay: `${i * 0.37}s` }} />
        ))}
      </svg>
      <div className="hero-layer hero-grid-wrap" style={{ '--depth': 30 }}>
        <div className="hero-grid" />
      </div>
      <div className="hero-haze" />
      <svg className="hero-layer hero-palms" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice" style={{ '--depth': 44 }}>
        <path d={PALMS_LEFT} fill="#07030a" />
        <path d={PALMS_RIGHT} fill="#07030a" />
      </svg>
      <div className="hero-sparks">
        {SPARKS.map((s, i) => (
          <span key={i} style={{
            left: s.left, bottom: s.bottom, width: s.size, height: s.size,
            animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s`, '--drift': `${s.drift}px`,
          }} />
        ))}
      </div>
      <div className="hero-vignette" />
    </div>
  )
}

export default memo(HeroScene)
