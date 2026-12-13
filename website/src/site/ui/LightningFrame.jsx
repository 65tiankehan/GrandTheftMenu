// The menu's lightning, running around any box: put it inside a relatively positioned element
// with a border radius. It measures its parent and redraws when that changes size.
//   <div className="relative rounded-2xl"> <LightningFrame radius={16} /> … </div>
import { useLayoutEffect, useRef, useState } from 'react'
import Lightning from '../../menu/Lightning.jsx'

export default function LightningFrame({ radius = 16, seed = 3, speed = 5, colour = '#ff2f93', amplitude = 1.8, width = 1.2, glow = 4, dash = 0.08, className = '' }) {
  const ref = useRef(null)
  const [size, setSize] = useState(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const measure = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      setSize((s) => (s && s.w === w && s.h === h ? s : { w, h }))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={ref} className={`pointer-events-none absolute inset-0 ${className}`} style={{ borderRadius: radius }} aria-hidden="true">
      {size && size.w > 0 && (
        <Lightning w={size.w} h={size.h} r={radius} seed={seed} speed={speed} colour={colour}
          amplitude={amplitude} width={width} glow={glow} dash={dash} />
      )}
    </div>
  )
}
