// Shows its content with a rise-and-sharpen when it scrolls into view (once).
//   <Reveal>…</Reveal>                         rises from below
//   <Reveal from="left|right|scale|fade" delay={120} as="li">
// Children of a <Reveal stagger={80}> container that are themselves <Reveal> get increasing
// delays when passed `index`.
import { createElement, useEffect, useRef, useState } from 'react'

export function useInView({ threshold = 0.15, rootMargin = '0px 0px -8% 0px', once = true } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (!('IntersectionObserver' in window)) {
      setInView(true)
      return undefined
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        if (once) io.disconnect()
      } else if (!once) {
        setInView(false)
      }
    }, { threshold, rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, rootMargin, once])
  return [ref, inView]
}

export default function Reveal({
  as = 'div', from = 'up', delay = 0, index = 0, stagger = 70, className = '', style, children, ...rest
}) {
  const [ref, inView] = useInView()
  return createElement(as, {
    ref,
    className: `reveal ${inView ? 'is-in' : ''} ${className}`,
    'data-reveal': from === 'up' ? undefined : from,
    style: { '--reveal-delay': `${delay + index * stagger}ms`, ...style },
    ...rest,
  }, children)
}
