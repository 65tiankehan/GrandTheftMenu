// The menu as a window on the page: sidebar, panel and info card move together.
//
// Grab it anywhere marked [data-drag] -- the glass, the logo, the welcome motif, the header or the
// grip. It stays within the window, and where it was put is remembered. A drag never turns into a
// click on a row: the click is swallowed when the pointer actually moved.
import { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { StageScale } from './Stage.jsx'
import { MENU_BOUNDS, STAGE } from './theme.js'

export const POS_KEY = 'gtm-menu-pos-v2'
const KEEP_ON_SCREEN = 120  // units of the menu that must stay inside the window

export function loadPos() {
  try {
    const saved = JSON.parse(localStorage.getItem(POS_KEY))
    if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) return { x: saved.x, y: saved.y }
  } catch {
    // nothing saved, or the browser does not allow it: start where the game puts the menu
  }
  return { x: 0, y: 0 }
}

function savePos(pos) {
  try {
    localStorage.setItem(POS_KEY, JSON.stringify(pos))
  } catch {
    // the window still moves, it is only not remembered
  }
}

export function clearPos() {
  try {
    localStorage.removeItem(POS_KEY)
  } catch {
    // nothing to forget
  }
}

const clamp = (v, lo, hi) => (lo > hi ? (lo + hi) / 2 : Math.max(lo, Math.min(hi, v)))

/** Keeps the menu reachable: it may hang over an edge, but not leave the window. */
export function clampPos(pos, scale) {
  const viewL = -(window.innerWidth - STAGE.w * scale) / (2 * scale)
  const viewT = -(window.innerHeight - STAGE.h * scale) / (2 * scale)
  const viewR = viewL + window.innerWidth / scale
  const viewB = viewT + window.innerHeight / scale
  return {
    x: clamp(pos.x, viewL - MENU_BOUNDS.right + KEEP_ON_SCREEN, viewR - MENU_BOUNDS.left - KEEP_ON_SCREEN),
    y: clamp(pos.y, viewT - MENU_BOUNDS.top, viewB - MENU_BOUNDS.top - KEEP_ON_SCREEN),
  }
}

export default function MenuWindow({ children }) {
  const scale = useContext(StageScale)
  const [pos, setPos] = useState(loadPos)
  const live = useRef(pos)
  const dragging = useRef(null)
  live.current = pos

  // The window may have been resized, or the saved place may be off screen now.
  useEffect(() => {
    const fix = () => setPos((p) => clampPos(p, scale))
    fix()
    window.addEventListener('resize', fix)
    return () => window.removeEventListener('resize', fix)
  }, [scale])

  const reset = useCallback(() => {
    clearPos()
    setPos({ x: 0, y: 0 })
  }, [])

  // The drag runs on a captured pointer: every move and the release are delivered to this element,
  // even over an iframe or outside the window, and `lostpointercapture` ends it if anything else
  // takes the pointer away. Without that a missed `pointerup` would leave the menu stuck to the
  // cursor for good.
  const onPointerDown = (event) => {
    if (event.button !== 0 || !event.isPrimary || !event.target.closest?.('[data-drag]')) return
    if (dragging.current) dragging.current()
    event.preventDefault()
    const node = event.currentTarget
    const id = event.pointerId
    const from = { x: event.clientX, y: event.clientY }
    const base = live.current
    let moved = false

    const move = (e) => {
      if (e.pointerId !== id) return
      // The button must still be held. If the release was missed -- it happened outside the
      // window, or something swallowed it -- the next move ends the drag instead of the menu
      // sticking to the cursor.
      if (e.pointerType === 'mouse' && !(e.buttons & 1)) {
        stop(e)
        return
      }
      if (!moved && Math.abs(e.clientX - from.x) + Math.abs(e.clientY - from.y) > 3) {
        moved = true
        document.body.classList.add('gtm-dragging')
      }
      if (moved) {
        setPos(clampPos({ x: base.x + (e.clientX - from.x) / scale, y: base.y + (e.clientY - from.y) / scale }, scale))
      }
    }
    const stop = (e) => {
      if (e && e.pointerId !== undefined && e.pointerId !== id) return
      node.removeEventListener('pointermove', move)
      node.removeEventListener('pointerup', stop)
      node.removeEventListener('pointercancel', stop)
      node.removeEventListener('lostpointercapture', stop)
      window.removeEventListener('blur', stop)
      try {
        node.releasePointerCapture(id)
      } catch {
        // the pointer was already gone
      }
      document.body.classList.remove('gtm-dragging')
      dragging.current = null
      if (moved) {
        savePos(live.current)
        // The release must not also count as a click on the row under the pointer.
        window.addEventListener('click', (e2) => e2.stopPropagation(), { capture: true, once: true })
      }
    }

    dragging.current = stop
    try {
      node.setPointerCapture(id)
    } catch {
      // older browsers: the listeners below still work, they just follow the element
    }
    node.addEventListener('pointermove', move)
    node.addEventListener('pointerup', stop)
    node.addEventListener('pointercancel', stop)
    node.addEventListener('lostpointercapture', stop)
    window.addEventListener('blur', stop)
  }

  // If the menu is closed while it is being dragged, let go of everything.
  useEffect(() => () => dragging.current?.(), [])

  return (
    <div
      className="absolute left-0 top-0"
      style={{ width: STAGE.w, height: STAGE.h, transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
      onPointerDown={onPointerDown}
    >
      {typeof children === 'function' ? children({ reset }) : children}
    </div>
  )
}
