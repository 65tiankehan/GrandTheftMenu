// Sets --mx / --my (px) on an element while the pointer moves over it, for .glass-card's light
// and rim. With `tilt` (degrees) the element also leans towards the pointer.
//   const glow = usePointerGlow({ tilt: 6 });  <div ref={glow} className="glass-card has-rim">
import { useCallback, useRef } from 'react'

export default function usePointerGlow({ tilt = 0 } = {}) {
  const cleanup = useRef(null)
  return useCallback((el) => {
    cleanup.current?.()
    cleanup.current = null
    if (!el) return
    let raf = 0
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const move = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const x = e.clientX - r.left
        const y = e.clientY - r.top
        el.style.setProperty('--mx', `${x}px`)
        el.style.setProperty('--my', `${y}px`)
        if (tilt && !reduce) {
          const rx = ((y / r.height) - 0.5) * -2 * tilt
          const ry = ((x / r.width) - 0.5) * 2 * tilt
          el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`
        }
      })
    }
    const leave = () => {
      cancelAnimationFrame(raf)
      if (tilt) el.style.transform = ''
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    cleanup.current = () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [tilt])
}
