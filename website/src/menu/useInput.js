// Keyboard, controller and wheel, mapped onto the same actions the PS5 pad triggers.
//
// Keyboard:  arrows move / change / unfold, Enter or Space runs the row, Esc or Backspace goes
//            back, Q and E are L1 / R1, [ and ] are L2 / R2, M opens and closes the menu.
// Controller: the browser's standard mapping, which a DualSense follows.
import { useEffect, useRef } from 'react'
import { PAD_INDEX } from './keyRows.js'

const KEYS = {
  ArrowUp: ['move', { dir: -1 }],
  ArrowDown: ['move', { dir: 1 }],
  ArrowLeft: ['adjust', { dir: -1 }],
  ArrowRight: ['more'],
  Enter: ['activate'],
  Space: ['activate'],
  Escape: ['back'],
  Backspace: ['back'],
  KeyQ: ['category', { dir: -1 }],
  KeyE: ['category', { dir: 1 }],
  PageUp: ['category', { dir: -1 }],
  PageDown: ['category', { dir: 1 }],
  BracketLeft: ['letter', { dir: -1 }],
  BracketRight: ['letter', { dir: 1 }],
  KeyM: ['toggleOpen'],
}

// 0 cross, 1 circle, 4 L1, 5 R1, 6 L2, 7 R2, 9 options, 12-15 d-pad.
const PAD = {
  0: ['activate'],
  1: ['back'],
  4: ['category', { dir: -1 }],
  5: ['category', { dir: 1 }],
  6: ['letter', { dir: -1 }],
  7: ['letter', { dir: 1 }],
  9: ['toggleOpen'],
  12: ['move', { dir: -1 }],
  13: ['move', { dir: 1 }],
  14: ['adjust', { dir: -1 }],
  15: ['more'],
}
const REPEATS = new Set([12, 13, 14, 15])
const FIRST_REPEAT_MS = 380
const NEXT_REPEAT_MS = 110

// Where text is typed, the keys belong to the text.
const typing = (el) => !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))

/**
 * Wires keyboard, wheel and controller to `dispatch`.
 *
 * Without options everything listens on the whole window (the full-screen replica). The website
 * passes `options` -- read on every event, so they can change without new listeners:
 *   keyboard()  true while the keys belong to the menu
 *   pad()       true while the controller belongs to the menu
 *   wheel       a ref to the element the wheel works over (only while wheelOn() is true); the page
 *               does not scroll while it does
 */
export function useMenuInput(dispatch, options) {
  const opts = useRef(options)
  opts.current = options
  const wheelEl = options?.wheel

  useEffect(() => {
    const send = ([type, extra]) => dispatch({ type, ...extra, now: Date.now() })
    const keysOn = () => !opts.current || !opts.current.keyboard || opts.current.keyboard()
    const padOn = () => !opts.current || !opts.current.pad || opts.current.pad()
    const wheelOn = () => !opts.current || !opts.current.wheelOn || opts.current.wheelOn()

    const onKey = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      if (!keysOn() || typing(event.target)) return
      if (opts.current?.editCombo && event.code !== 'Escape') return
      const hit = KEYS[event.code]
      if (!hit) return
      event.preventDefault()
      if (!event.repeat || hit[0] === 'move' || hit[0] === 'adjust') send(hit)
    }

    let wheelAt = 0
    const onWheel = (event) => {
      if (!event.deltaY || !wheelOn()) return
      if (wheelEl) event.preventDefault()  // the list scrolls, not the page under the menu
      const now = performance.now()
      if (now - wheelAt < 55) return  // a trackpad sends many small steps for one flick
      wheelAt = now
      dispatch({ type: 'move', dir: event.deltaY > 0 ? 1 : -1, now: Date.now() })
    }

    let frame = 0
    const was = {}
    const until = {}
    let comboHeld = false
    const poll = () => {
      const pads = navigator.getGamepads ? navigator.getGamepads() : []
      const pad = padOn() ? Array.from(pads).find((p) => p && p.connected) : null
      if (pad) {
        const now = performance.now()
        const combo = opts.current?.combo
        const held = combo?.every(key => pad.buttons[PAD_INDEX[key]]?.pressed)
        if (held && !comboHeld) send(['toggleOpen'])
        comboHeld = held
        for (const [index, action] of Object.entries(PAD)) {
          const i = Number(index)
          const down = !!pad.buttons[i]?.pressed
          if (held) { was[i] = down; until[i] = Infinity; continue }
          if (down && !was[i]) {
            send(action)
            until[i] = now + FIRST_REPEAT_MS
          } else if (down && REPEATS.has(i) && now >= until[i]) {
            send(action)
            until[i] = now + NEXT_REPEAT_MS
          }
          was[i] = down
        }
      }
      frame = requestAnimationFrame(poll)
    }

    // The wheel listens on the menu's element when the page gives one (not passive, so the page
    // can be kept from scrolling), otherwise on the whole window.
    const wheelTarget = wheelEl ? wheelEl.current : window
    window.addEventListener('keydown', onKey)
    wheelTarget?.addEventListener('wheel', onWheel, { passive: !wheelEl })
    frame = requestAnimationFrame(poll)
    return () => {
      window.removeEventListener('keydown', onKey)
      wheelTarget?.removeEventListener('wheel', onWheel)
      cancelAnimationFrame(frame)
    }
  }, [dispatch, wheelEl])
}
