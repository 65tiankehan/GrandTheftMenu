import { useLocale } from '../Locale.jsx'
// The live menu of the website: the real menu (src/menu) running on the page.
//
// It starts docked in a slot of the page (<MenuDockSlot/>, in the hero) and scrolls with it. It can
// be undocked -- with the button, a double-click on the grip, or by simply dragging it out of the
// slot -- and then floats above the page, fixed to the window, where it can be dragged anywhere,
// resized, minimised to a button, and docked back.
//
// How it is drawn. The menu lives on the game's 1920 x 1080 stage. The host shows only the menu's
// outline (MENU_BOUNDS, 952 x 680 units) at some scale, so the same element serves both modes:
//   docked    position: absolute in page coordinates, over the slot, as wide as the slot
//   floating  position: fixed in window coordinates, at its own scale
// The host is one element in a portal on <body> that never remounts, so a drag that starts docked
// carries on floating, and the menu keeps its state, its animations and its pointer capture.
// Switching modes animates (FLIP): the new box is laid out at once, and an inner wrapper is
// animated from where the old box was.
//
// Input. The keys belong to the menu only while it is "active" (clicked; a click elsewhere on the
// page releases it), so arrows and space still scroll the page otherwise. The wheel scrolls the
// menu's list only while it is active; the controller works while the menu is visible.
import {
  createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState,
} from 'react'
import { createPortal } from 'react-dom'
import MenuSurface from '../../menu/MenuSurface.jsx'
import { StageScale } from '../../menu/Stage.jsx'
import { MENU_BOUNDS, PANEL, PANEL_CANVAS, STAGE } from '../../menu/theme.js'
import { useMenuCore } from '../../menu/useMenuCore.js'
import { useMenuInput } from '../../menu/useInput.js'
import { usePlatform } from '../Platform.jsx'
import LiveToolbar from './LiveToolbar.jsx'
import './live.css'

export const MENU_W = MENU_BOUNDS.right - MENU_BOUNDS.left   // 952 units
export const MENU_H = MENU_BOUNDS.bottom - MENU_BOUNDS.top   // 680 units
export const MENU_ASPECT = `${MENU_W} / ${MENU_H}`
// On a phone the docked menu leaves out the info card's column (sidebar + panel end at x 734), so
// the rows are a third larger. The card, when it shows, hangs over the right edge.
export const COMPACT_W = 734 - MENU_BOUNDS.left              // 694 units
const COMPACT_QUERY = '(max-width: 720px)'

function useCompact() {
  const [on, setOn] = useState(() => window.matchMedia?.(COMPACT_QUERY).matches ?? false)
  useEffect(() => {
    const mq = window.matchMedia?.(COMPACT_QUERY)
    if (!mq) return undefined
    const f = () => setOn(mq.matches)
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [])
  return on
}

const FLOAT_KEY = 'gtm-site-float-v2'
const MIN_SCALE = 0.36
const MAX_SCALE = 1.25
const DRAG_OUT_PX = 10      // how far a docked menu must be pulled before it comes loose
const KEEP_X = 140          // px of a floating menu that stay inside the window, left and right
const KEEP_Y = 90           // and at the bottom

const LiveMenuContext = createContext(null)

/** The live menu's controls, for any part of the page. */
export function useLiveMenu() {
  const ctx = useContext(LiveMenuContext)
  if (!ctx) throw new Error('useLiveMenu needs <LiveMenuProvider>')
  return ctx
}

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// Start at the actual docked size. Save deliberate zoom changes separately from drags.
function fitScale(width) {
  return Math.max(MIN_SCALE, Math.min(MAX_SCALE, (innerHeight - 24) / MENU_H, (innerWidth - 24) / width))
}

function initialFloat(rect, width) {
  const saved = loadFloat()
  const desired = saved?.zoom ?? Math.max(1, (rect?.height || 0) / MENU_H)
  const scale = Math.min(desired, fitScale(width))
  const x = saved?.x ?? rect?.left ?? innerWidth
  const y = saved?.y ?? rect?.top ?? innerHeight
  return {
    zoom: saved?.zoom, scale,
    x: Math.max(12, Math.min(innerWidth - width * scale - 12, x)),
    y: Math.max(12, Math.min(innerHeight - MENU_H * scale - 12, y)),
  }
}

function clampFloat(f, width = COMPACT_W) {
  const scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, f.scale))
  const w = width * scale
  const h = MENU_H * scale
  const vw = window.innerWidth
  const vh = window.innerHeight
  const lo = (a, b) => Math.min(a, b)
  return {
    zoom: f.zoom, scale,
    x: Math.max(lo(-(w - KEEP_X), 0), Math.min(vw - KEEP_X, f.x)),
    y: Math.max(lo(-h * 0.08, 0), Math.min(vh - KEEP_Y, f.y)),
  }
}

function loadFloat() {
  try {
    const f = JSON.parse(localStorage.getItem(FLOAT_KEY))
    if (f && [f.x, f.y, f.scale, f.zoom ?? 1].every(Number.isFinite)) return clampFloat(f)
  } catch {
    // nothing saved, or no storage
  }
  return null
}

function saveFloat(f) {
  try {
    localStorage.setItem(FLOAT_KEY, JSON.stringify(f))
  } catch {
    // it floats, it is only not remembered
  }
}

export function LiveMenuProvider({ children }) {
  const { tx, language } = useLocale()
  const { pc } = usePlatform()
  const core = useMenuCore({ lang: !pc && language === 'de' ? 'de' : 'en', fpsEnabled: false, pc })
  const { dispatch, state } = core
  useEffect(() => {
    if (!pc) dispatch({ type: 'language', lang: language === 'de' ? 'de' : 'en' })
  }, [dispatch, language, pc])
  const compact = useCompact()
  const dockW = !compact && core.model.preview && state.open ? MENU_W : COMPACT_W

  const [mode, setMode] = useState('docked')        // docked | floating | mini
  const [active, setActive] = useState(false)
  const [float, setFloat] = useState(() => initialFloat(null, dockW))
  const [slotEl, setSlotEl] = useState(null)
  const [slotBox, setSlotBox] = useState(null)       // { x, y, w } in page coordinates
  const [slotVisible, setSlotVisible] = useState(true)
  const [dragging, setDragging] = useState(false)

  const hostRef = useRef(null)
  const flyRef = useRef(null)
  const pendingFly = useRef(null)  // { x, y, w } in window coordinates, where the old box was
  const live = useRef({})
  live.current = { mode, float, slotBox, active }

  // --- where the slot is -----------------------------------------------------------------------
  useLayoutEffect(() => {
    if (!slotEl) return undefined
    const measure = () => {
      const r = slotEl.getBoundingClientRect()
      const next = { x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width }
      setSlotBox((old) => (old && Math.abs(old.x - next.x) < 0.5 && Math.abs(old.y - next.y) < 0.5
        && Math.abs(old.w - next.w) < 0.5 ? old : next))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(slotEl)
    ro.observe(document.body)
    window.addEventListener('resize', measure)
    window.addEventListener('load', measure)
    document.fonts?.ready.then(measure)
    // Anything above the slot that changes height without resizing the body is caught here.
    const timer = window.setInterval(measure, 800)
    const io = new IntersectionObserver(([e]) => setSlotVisible(e.isIntersecting), { threshold: 0.15 })
    io.observe(slotEl)
    return () => {
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('load', measure)
      window.clearInterval(timer)
    }
  }, [slotEl])

  // A floating menu stays reachable when the window shrinks.
  useEffect(() => {
    const fix = () => setFloat(f => {
      const scale = Math.min(f.zoom ?? Math.max(1, (hostRef.current?.offsetHeight || 0) / MENU_H), fitScale(dockW))
      return clampFloat({ ...f, scale,
        x: Math.min(Math.max(8, f.x), innerWidth - dockW * scale - 8),
        y: Math.min(Math.max(8, f.y), innerHeight - MENU_H * scale - 8),
      }, dockW)
    })
    if (live.current.mode !== 'docked') fix()
    window.addEventListener('resize', fix)
    return () => window.removeEventListener('resize', fix)
  }, [dockW])

  // --- the FLIP animation between two boxes ------------------------------------------------------
  useLayoutEffect(() => {
    const from = pendingFly.current
    pendingFly.current = null
    const el = flyRef.current
    const host = hostRef.current
    if (!from || !el || !host || reducedMotion()) return
    const to = host.getBoundingClientRect()
    if (!to.width) return
    const k = from.w / to.width
    el.getAnimations?.().forEach((a) => a.cancel())
    el.animate?.([
      { transform: `translate(${from.x - to.left}px, ${from.y - to.top}px) scale(${k})`, opacity: 0.92 },
      { transform: 'none', opacity: 1 },
    ], { duration: 560, easing: 'cubic-bezier(0.2, 0.9, 0.2, 1)' })
  }, [mode, float, slotBox])

  const rememberBox = () => {
    const r = hostRef.current?.getBoundingClientRect()
    if (r && r.width) pendingFly.current = { x: r.left, y: r.top, w: r.width }
  }

  // --- mode changes ----------------------------------------------------------------------------
  const undock = useCallback(() => {
    rememberBox()
    setFloat(initialFloat(hostRef.current?.getBoundingClientRect(), dockW))
    setMode('floating')
    setActive(true)
  }, [dockW])

  const dock = useCallback(() => {
    const slot = slotEl
    const go = () => {
      rememberBox()
      setMode('docked')
    }
    if (!slot) return go()
    const r = slot.getBoundingClientRect()
    const inView = r.top < window.innerHeight * 0.8 && r.bottom > window.innerHeight * 0.2
    if (inView || reducedMotion()) return go()
    // Bring the slot into view first, then fly into it.
    slot.scrollIntoView({ behavior: 'smooth', block: 'center' })
    let done = false
    const finish = () => {
      if (done) return
      done = true
      window.removeEventListener('scrollend', finish)
      go()
    }
    window.addEventListener('scrollend', finish, { once: true })
    window.setTimeout(finish, 900)
    return undefined
  }, [slotEl])

  const minimize = useCallback(() => {
    setMode('mini')
    setActive(false)
  }, [])

  const restore = useCallback(() => {
    setFloat((f) => clampFloat(f))
    setMode('floating')
    setActive(true)
  }, [dockW])

  const setScale = useCallback((next) => {
    rememberBox()
    setFloat((f) => {
      // grow / shrink around the box's centre
      const w0 = dockW * f.scale
      const h0 = MENU_H * f.scale
      const s = Math.max(MIN_SCALE, Math.min(MAX_SCALE, typeof next === 'function' ? next(f.scale) : next))
      const nf = clampFloat({ zoom: s, scale: s, x: f.x + (w0 - dockW * s) / 2, y: f.y + (h0 - MENU_H * s) / 2 }, dockW)
      saveFloat(nf)
      return nf
    })
  }, [dockW])

  /** Opens a category of the menu (by index or by its English name) and shows the menu. */
  const openCategory = useCallback((which) => {
    const index = typeof which === 'number' ? which : state.roots.findIndex((r) => r.t === which)
    if (index < 0) return
    if (!state.open) dispatch({ type: 'toggleOpen' })
    dispatch({ type: 'selectCategory', index })
    setActive(true)
    const m = live.current.mode
    if (m === 'mini') restore()
    else if (m === 'docked' && slotEl) {
      const r = slotEl.getBoundingClientRect()
      if (r.top < 0 || r.bottom > window.innerHeight) slotEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [dispatch, restore, slotEl, state.open, state.roots])

  // --- input -----------------------------------------------------------------------------------
  const slotVisibleRef = useRef(slotVisible)
  slotVisibleRef.current = slotVisible
  useMenuInput(dispatch, {
    combo: state.combo, editCombo: state.editCombo,
    keyboard: () => live.current.active && live.current.mode !== 'mini',
    pad: () => live.current.mode === 'floating' || (live.current.mode === 'docked' && slotVisibleRef.current),
    wheel: hostRef,
    wheelOn: () => live.current.active,
  })

  // A press anywhere else on the page hands the keys back to the page.
  useEffect(() => {
    const onDown = (e) => {
      if (!hostRef.current?.contains(e.target)) setActive(false)
    }
    document.addEventListener('pointerdown', onDown, true)
    return () => document.removeEventListener('pointerdown', onDown, true)
  }, [])

  // --- dragging --------------------------------------------------------------------------------
  const onPointerDown = (event) => {
    setActive(true)
    if (event.button !== 0 || !event.isPrimary || !event.target.closest?.('[data-drag]')) return
    const m = live.current.mode
    // On a touch screen a docked menu does not come loose: the finger scrolls the page.
    if (m === 'docked' && event.pointerType === 'touch') return
    if (m === 'mini') return
    event.preventDefault()

    const host = hostRef.current
    const id = event.pointerId
    const from = { x: event.clientX, y: event.clientY }
    const box = host.getBoundingClientRect()
    // the point of the menu under the pointer, as a fraction of its box
    const fx = (event.clientX - box.left) / (MENU_W * (box.height / MENU_H))
    const fy = (event.clientY - box.top) / box.height
    let started = m === 'floating' ? false : null  // null: still docked, waiting for a real pull
    let { scale, zoom } = live.current.float
    let moved = false

    const place = (cx, cy) => {
      const nf = clampFloat({ zoom, scale, x: cx - fx * MENU_W * scale, y: cy - fy * MENU_H * scale }, dockW)
      setFloat(nf)
      return nf
    }

    const move = (e) => {
      if (e.pointerId !== id) return
      if (e.pointerType === 'mouse' && !(e.buttons & 1)) {
        stop(e)
        return
      }
      const dist = Math.abs(e.clientX - from.x) + Math.abs(e.clientY - from.y)
      if (!moved && dist > (started === null ? DRAG_OUT_PX : 3)) {
        moved = true
        document.body.classList.add('gtm-dragging')
        setDragging(true)
        if (started === null) {
          // Pulled out of the slot: it comes loose at its floating size, under the pointer.
          rememberBox()
          const next = initialFloat(box, dockW)
          scale = next.scale
          zoom = next.zoom
          setMode('floating')
          started = true
        }
      }
      if (moved) live.current.lastFloat = place(e.clientX, e.clientY)
    }

    const stop = (e) => {
      if (e && e.pointerId !== undefined && e.pointerId !== id) return
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerup', stop)
      host.removeEventListener('pointercancel', stop)
      host.removeEventListener('lostpointercapture', stop)
      window.removeEventListener('blur', stop)
      try {
        host.releasePointerCapture(id)
      } catch {
        // already gone
      }
      document.body.classList.remove('gtm-dragging')
      setDragging(false)
      if (moved) {
        if (live.current.lastFloat) saveFloat(live.current.lastFloat)
        // the release must not also click the row under the pointer
        window.addEventListener('click', (e2) => e2.stopPropagation(), { capture: true, once: true })
      }
    }

    try {
      host.setPointerCapture(id)
    } catch {
      // the listeners still follow the element
    }
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerup', stop)
    host.addEventListener('pointercancel', stop)
    host.addEventListener('lostpointercapture', stop)
    window.addEventListener('blur', stop)
  }

  // --- the host --------------------------------------------------------------------------------
  const docked = mode === 'docked'
  // Until the slot has been measured the host waits, invisible (it must exist from the start: the
  // wheel listens on it).
  const { menuSize, menuSide } = core.fpsSettings
  const factor = menuSize === 2 ? 0.78 : menuSize === 1 && !compact ? 1.04 : 1
  const dockScale = slotBox ? slotBox.w / dockW * factor : 0.5
  const box = docked
    ? (slotBox ? {
      x: slotBox.x + (slotBox.w - dockScale * dockW) * (menuSide || (factor > 1 ? 0.5 : 0)),
      y: slotBox.y + (slotBox.w / COMPACT_W - dockScale) * MENU_H / 2,
      s: dockScale,
    } : { x: 0, y: 0, s: 0.5, wait: true })
    : { x: float.x, y: float.y, s: float.scale }

  const host = (
    <div
      ref={hostRef}
      className={`gtm-live is-${mode}${active ? ' is-active' : ''}${dragging ? ' is-dragging' : ''}`}
      style={{
        position: docked ? 'absolute' : 'fixed',
        left: 0,
        top: 0,
        width: dockW * box.s,
        height: MENU_H * box.s,
        transform: `translate3d(${box.x}px, ${box.y}px, 0)`,
        visibility: mode === 'mini' || box.wait ? 'hidden' : 'visible',
      }}
      onPointerDown={onPointerDown}
      aria-label={tx("Live menu")}
      role="application"
    >
      <div ref={flyRef} className="gtm-live-fly">
        <div
          key={core.fontsReady ? 'fonts' : 'loading'}
          className="gtm-live-stage"
          style={{
            width: STAGE.w,
            height: STAGE.h,
            transform: `scale(${box.s}) translate(${-MENU_BOUNDS.left}px, ${-MENU_BOUNDS.top}px)`,
          }}
        >
          <StageScale.Provider value={box.s}>
            <MenuSurface
              core={core}
              hidePreview={compact}
              onReset={docked ? () => undock() : dock}
              gripTitle={docked
                ? (tx("Drag out to undock · double-click to float"))
                : (tx("Drag to move · double-click to dock"))}
            />
          </StageScale.Provider>
        </div>
        <LiveToolbar
          scale={box.s}
          band={(PANEL_CANVAS.y + PANEL.y - MENU_BOUNDS.top) * box.s}
          left={(PANEL_CANVAS.x + 40 - MENU_BOUNDS.left) * box.s}
          width={(PANEL_CANVAS.w - 50) * box.s}
        />
      </div>
    </div>
  )

  const value = useMemo(() => ({
    core, state, dispatch, mode, active, setActive, dock, undock, minimize, restore, setScale,
    scale: float.scale, minScale: MIN_SCALE, maxScale: MAX_SCALE, openCategory, setSlotEl, slotVisible, compact,
  }), [core, state, dispatch, mode, active, dock, undock, minimize, restore, setScale, float.scale,
    openCategory, slotVisible, compact])

  return (
    <LiveMenuContext.Provider value={value}>
      {children}
      {createPortal(host, document.body)}
      {mode === 'mini' && createPortal(<MiniButton onClick={restore} />, document.body)}
    </LiveMenuContext.Provider>
  )
}

function MiniButton({ onClick }) {
  const { tx } = useLocale()
  return (
    <button type="button" className="gtm-live-mini" onClick={onClick}>
      <img src={`${import.meta.env.BASE_URL}ui/logo.png`} alt="" draggable={false} />
      <span>{tx("Open live menu")}</span>
    </button>
  )
}

/**
 * The place on the page where the menu docks. It keeps the menu's proportions; while the menu
 * floats it shows an outline with a button that brings it back.
 */
export function MenuDockSlot({ className = '', style }) {
  const { tx } = useLocale()
  const { setSlotEl, mode, dock } = useLiveMenu()
  return (
    <div
      ref={setSlotEl}
      className={`gtm-dock-slot ${mode !== 'docked' ? 'is-empty' : ''} ${className}`}
      style={{ aspectRatio: `${COMPACT_W} / ${MENU_H}`, ...style }}
    >
      {mode !== 'docked' && (
        <div className="gtm-dock-ghost">
          <div className="gtm-dock-ghost-frame" />
          <p>{tx("The menu is floating above the page.")}</p>
          <button type="button" className="gtm-dock-ghost-btn" onClick={dock}>
            {tx("Dock it here")}
          </button>
        </div>
      )}
    </div>
  )
}
