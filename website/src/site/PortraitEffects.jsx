import { useEffect, useId, useRef } from 'react'

export function MandyWink() {
  const id = useId()
  return (
    <svg className="mandy-wink" viewBox="0 0 425 410" aria-hidden="true">
      <defs>
        <radialGradient id={id}>
          <stop stopColor="#d48d72" />
          <stop offset="1" stopColor="#83402e" />
        </radialGradient>
      </defs>
      <g transform="translate(224.1 49.8) rotate(-11)">
        <g className="mandy-lid">
          <path d="M-7.4 4 Q-1 -2 7.4 4 L7 5 Q0 7.8 -7 5Z" fill={'url(#' + id + ')'} />
          <path d="M-7.8 3.8 Q-.5 6.2 7.5 3.5 Q0 8.6 -7.8 3.8" fill="#260f0f" />
          <path d="M-6 2.8 Q0 -1.6 6 2.9" fill="none" stroke="#351416" strokeWidth=".45" opacity=".55" />
        </g>
        <g transform="translate(9.2 3.2)">
          <path className="mandy-sparkle" fill="#fffdf3"
            d="M0 -7 Q.6 -.8 5.5 0 Q.6 .8 0 7 Q-.6 .8 -5.5 0 Q-.6 -.8 0 -7Z" />
        </g>
      </g>
    </svg>
  )
}

// Positions are in card units relative to the right lip of the glass.
function drop(ctx, x, y, radius, stretch) {
  if (y > 210) return
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(radius, radius * stretch)
  ctx.beginPath()
  ctx.arc(0, 0, 1, 0, Math.PI * 2)
  ctx.fillStyle = '#81112bbd'
  ctx.fill()
  ctx.strokeStyle = '#ff99a3'
  ctx.lineWidth = .23
  ctx.stroke()
  ctx.beginPath()
  ctx.ellipse(-.35, -.36, .23, .36, .45, 0, Math.PI * 2)
  ctx.fillStyle = '#fff3e6'
  ctx.fill()
  ctx.restore()
}

// A short crest travels across the drink, then settles back below the rim.
function drawWave(ctx, time) {
  const height = Math.sin(Math.PI * Math.min(1, time / .72))
  const lip = 6 - height * 8
  ctx.beginPath()
  ctx.moveTo(-39, 5)
  ctx.bezierCurveTo(-21, 5, -12, lip, -3, lip)
  ctx.quadraticCurveTo(0, lip, 1, lip + 1)
  ctx.strokeStyle = '#ffbaad'
  ctx.lineWidth = .85
  ctx.stroke()
  ctx.lineTo(-4, 7)
  ctx.quadraticCurveTo(-20, 10, -39, 5)
  ctx.fillStyle = '#800e30d6'
  ctx.fill()
}

// Emission time, horizontal and vertical speeds, radius.
const splashes = [
  [.2, 119, -83, 1.15], [.25, 103, -64, .8],
  [.58, 21, 6, 1.6], [.78, 9, 0, 1],
]

// Each part of the stream leaves the rim at a different time. Gravity stretches
// the leading edge while the last few drops fall almost straight down.
function drawSpill(ctx, time) {
  ctx.clearRect(-50, -20, 148, 322)
  ctx.globalAlpha = Math.min(1, time * 10, Math.max(0, (.72 - time) * 8))
  drawWave(ctx, time)
  ctx.globalAlpha = 1

  const left = []
  const right = []
  for (let i = 0; i <= 100; i++) {
    const age = time - (.16 + i * .0036)
    if (age < 0) break
    const speed = 83 - i * .54 + 4 * Math.sin(i * .13)
    const x = age * speed
    const y = age * (585 * age - 54 + i * .7)
    const width = (1.3 + 2 * Math.sin(i * Math.PI / 100)) / (1 + 9 * age)
    const breakup = age - .27 - .04 * Math.sin(i * .055)
    if (breakup > 0) {
      if (i % 7 === 0) {
        const drift = breakup * 13 * Math.sin(i)
        const radius = 1.2 + .55 * Math.cos(i * .43)
        drop(ctx, x + drift, y + drift, radius, 1.4 + .4 * Math.sin(i))
      }
      continue
    }
    // At the rim the liquid is moving sideways, then its velocity turns down.
    const angle = Math.atan2(1170 * age - 54 + i * .7, speed)
    const dx = width * Math.sin(angle)
    const dy = width * Math.cos(angle)
    left.push([x - dx, y + dy])
    right.push([x + dx, y - dy])
  }
  if (left.length) {
    const tipX = (left[0][0] + right[0][0]) / 2
    const tipY = (left[0][1] + right[0][1]) / 2
    ctx.beginPath()
    for (const [x, y] of left) ctx.lineTo(x, y)
    for (const [x, y] of right.reverse()) ctx.lineTo(x, y)
    ctx.closePath()
    ctx.fillStyle = '#a30b36cd'
    ctx.fill()
    ctx.strokeStyle = '#ffa194'
    ctx.lineWidth = .65
    ctx.stroke()
    drop(ctx, tipX, tipY, 1.25, 1.4)
  }
  for (const [start, vx, vy, size] of splashes) {
    const age = time - start
    if (age > 0) drop(ctx, age * vx, age * (585 * age + vy), size, 1 + age)
  }
}

export function CocktailSpill() {
  const canvas = useRef(null)
  useEffect(() => {
    const ctx = canvas.current.getContext('2d')
    if (!ctx) return
    ctx.setTransform(2, 0, 0, 2, 327 * 2, 108 * 2)
    const start = performance.now()
    let frame
    function render(now) {
      const time = Math.max(0, (now - start) / 1000)
      drawSpill(ctx, time)
      if (time < 1.45) frame = requestAnimationFrame(render)
    }
    frame = requestAnimationFrame(render)
    return () => cancelAnimationFrame(frame)
  }, [])
  return <canvas className="cocktail-spill" width="850" height="820" aria-hidden="true" ref={canvas} />
}
