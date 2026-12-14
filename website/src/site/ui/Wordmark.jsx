// The name in the top bar. It types GRAND THEFT MENU, deletes back to GTM, and repeats; the first
// letters G, T, M are purple. A hidden copy of the long name reserves the width, so the nav does not move.
import { useEffect, useState } from 'react'
import './wordmark.css'

const LONG = 'GRAND THEFT MENU'
const SHORT = 'GTM'
const ANCHORS = [0, 6, 12] // G, T, M in the long name

export default function Wordmark() {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [shown, setShown] = useState(reduce ? LONG : SHORT)
  const [goal, setGoal] = useState(reduce ? LONG : SHORT)

  useEffect(() => {
    if (reduce) return undefined
    let timer
    if (shown === goal) {
      // Hold the name, then switch to the other form.
      timer = setTimeout(() => setGoal((g) => (g === LONG ? SHORT : LONG)), goal === LONG ? 5200 : 3000)
    } else if (goal.startsWith(shown)) {
      timer = setTimeout(() => setShown(goal.slice(0, shown.length + 1)), 90)
    } else {
      timer = setTimeout(() => setShown(shown.slice(0, -1)), 55)
    }
    return () => clearTimeout(timer)
  }, [shown, goal, reduce])

  const purple = (i) => goal === SHORT || ANCHORS.includes(i)

  return (
    <span className="site-nav-name">
      <span className="wm-sr">{LONG}</span>
      <span className="wm" aria-hidden="true">
        <span className="wm-size">{LONG}</span>
        <span className="wm-live">
          {[...shown].map((ch, i) => (
            <span key={i} className={purple(i) ? 'wm-p' : undefined}>{ch === ' ' ? '\u00a0' : ch}</span>
          ))}
          {!reduce && <span className="wm-cursor" />}
        </span>
      </span>
    </span>
  )
}
