// A number that counts up from 0 when it scrolls into view. Formats with thousands separators.
import { useEffect, useState } from 'react'
import { useInView } from './Reveal.jsx'

export default function CountUp({ to, duration = 1600, delay = 0, className = '', suffix = '', format }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!inView) return undefined
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setValue(to)
      return undefined
    }
    let raf = 0
    let start = 0
    const tick = (now) => {
      if (!start) start = now + delay
      const t = Math.max(0, Math.min(1, (now - start) / duration))
      const eased = 1 - Math.pow(1 - t, 4)
      setValue(Math.round(to * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, duration, delay])
  return <span ref={ref} className={className}>{format ? format(value) : value.toLocaleString('en-US')}{suffix}</span>
}
