// The lightning: a jagged arc that runs around the edge of a shape and flickers, with a glow.
//
// The arc itself is one long path along the shape's outline, drawn with a dash pattern. Moving the
// dash offset by CSS makes a short bright piece travel around the border, which costs no work per
// frame. Only the jagged shape is redrawn now and then, and only when the element is on screen.
import { useEffect, useId, useMemo, useRef, useState } from 'react'

// A deterministic generator, so a given seed always gives the same bolt.
function random(seed) {
  let s = (seed * 2654435761) >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

// Walks the outline of a rounded rectangle and returns points with the direction pointing outward.
function outline(w, h, r, steps) {
  const radius = Math.min(r, w / 2, h / 2)
  const straight = [w - 2 * radius, h - 2 * radius, w - 2 * radius, h - 2 * radius]
  const corner = (Math.PI / 2) * radius
  const total = straight[0] + straight[1] + straight[2] + straight[3] + 4 * corner
  const points = []
  for (let i = 0; i < steps; i += 1) {
    let d = (total * i) / steps
    let x = 0
    let y = 0
    let nx = 0
    let ny = 0
    // top edge, then top-right corner, right edge, and so on
    if (d < straight[0]) {
      x = radius + d; y = 0; nx = 0; ny = -1
    } else if ((d -= straight[0]) < corner) {
      const a = (d / corner) * (Math.PI / 2) - Math.PI / 2
      x = w - radius + Math.cos(a) * radius; y = radius + Math.sin(a) * radius
      nx = Math.cos(a); ny = Math.sin(a)
    } else if ((d -= corner) < straight[1]) {
      x = w; y = radius + d; nx = 1; ny = 0
    } else if ((d -= straight[1]) < corner) {
      const a = (d / corner) * (Math.PI / 2)
      x = w - radius + Math.cos(a) * radius; y = h - radius + Math.sin(a) * radius
      nx = Math.cos(a); ny = Math.sin(a)
    } else if ((d -= corner) < straight[2]) {
      x = w - radius - d; y = h; nx = 0; ny = 1
    } else if ((d -= straight[2]) < corner) {
      const a = (d / corner) * (Math.PI / 2) + Math.PI / 2
      x = radius + Math.cos(a) * radius; y = h - radius + Math.sin(a) * radius
      nx = Math.cos(a); ny = Math.sin(a)
    } else if ((d -= corner) < straight[3]) {
      x = 0; y = h - radius - d; nx = -1; ny = 0
    } else {
      const a = ((d - straight[3]) / corner) * (Math.PI / 2) + Math.PI
      x = radius + Math.cos(a) * radius; y = radius + Math.sin(a) * radius
      nx = Math.cos(a); ny = Math.sin(a)
    }
    points.push([x, y, nx, ny])
  }
  return points
}

// The jagged line: every point of the outline is pushed out or in a little, with the odd
// bigger kink, the way an arc jumps.
function boltPath(w, h, r, seed, amplitude) {
  const steps = Math.max(28, Math.round((w + h) / 7))
  const rnd = random(seed)
  const points = outline(w, h, r, steps)
  const parts = []
  points.forEach(([x, y, nx, ny], i) => {
    const kink = rnd() < 0.16 ? 2.1 : 1
    const push = (rnd() - 0.45) * amplitude * kink
    const px = x + nx * push
    const py = y + ny * push
    parts.push(`${i ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`)
  })
  return `${parts.join('')}Z`
}

/**
 * w, h, r: the shape the arc runs around, in units.
 * colour, core: the glow and the bright line inside it.
 * speed:  seconds for one lap.
 * live:   false stops the redraws (used for rows that are not selected).
 */
export default function Lightning({
  w, h, r = 7, seed = 1, colour = '#ff2f93', core = '#fff1f8',
  speed = 3.4, amplitude = 1.9, width = 1.1, glow = 3.4, dash = 0.08, live = true,
}) {
  const id = useId().replace(/:/g, '')
  const [tick, setTick] = useState(0)
  const timer = useRef(0)

  // A new jagged shape now and then, so the arc crackles. The travelling itself is CSS.
  useEffect(() => {
    if (!live) return undefined
    const again = () => {
      setTick((n) => (n + 1) % 1024)
      timer.current = window.setTimeout(again, 150 + Math.random() * 160)
    }
    timer.current = window.setTimeout(again, 150 + Math.random() * 160)
    return () => window.clearTimeout(timer.current)
  }, [live])

  const d = useMemo(() => boltPath(w, h, r, seed + tick * 97, amplitude), [w, h, r, seed, tick, amplitude])
  const length = 2 * (w + h)
  const arc = (part) => ({
    strokeDasharray: `${(length * part).toFixed(1)} ${(length * (1 - part)).toFixed(1)}`,
    animation: `gtm-arc ${speed}s linear infinite`,
    ['--gtm-arc-len']: `${length.toFixed(1)}px`,
  })

  return (
    <svg
      className="pointer-events-none absolute left-0 top-0 overflow-visible"
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      aria-hidden="true"
    >
      <defs>
        <filter id={`b${id}`} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation={glow / 2} result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* the halo, then the bright core at the head of it */}
      <path d={d} fill="none" stroke={colour} strokeWidth={width * 3.4} strokeOpacity={0.6}
        strokeLinecap="round" filter={`url(#b${id})`} style={arc(dash)} />
      <path d={d} fill="none" stroke={core} strokeWidth={width} strokeLinecap="round"
        style={arc(dash * 0.45)} />
    </svg>
  )
}
