// The menu's state and everything that runs alongside it, in one hook, so the full-screen replica
// and the website share the same logic: the reducer and the model, the 3 s notification timer, the
// page's frame rate for the FPS box, and the font loading the header's text measurement waits for.
import { useEffect, useMemo, useReducer, useState } from 'react'
import { buildModel, initialState, pageRows, reducer } from './state.js'
import { clearMeasureCache } from './text.js'

// The frame rate of the page, counted once a second, for the FPS box.
export function useFps(enabled = true) {
  const [fps, setFps] = useState(60)
  useEffect(() => {
    if (!enabled) return undefined
    let frames = 0
    let since = performance.now()
    let raf = 0
    const tick = (now) => {
      frames += 1
      if (now - since >= 1000) {
        setFps((frames * 1000) / (now - since))
        frames = 0
        since = now
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [enabled])
  return fps
}

// The header breaks its text with the menu's own fonts, so it is measured again once they load.
export function useMenuFonts() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let alive = true
    Promise.allSettled([
      document.fonts.load('600 15px "GTM Nunito"'),
      document.fonts.load('650 16.5px "GTM Nunito"'),
      document.fonts.load('800 22.5px "GTM Nunito"'),
      document.fonts.load('700 17px "GTM Sofia"'),
    ]).then(() => {
      if (!alive) return
      clearMeasureCache()
      setReady(true)
    })
    return () => {
      alive = false
    }
  }, [])
  return ready
}

/**
 * state, dispatch and the model of the menu. `lang` is the language it starts in.
 * `fpsEnabled` turns the page's frame counter on (only the replica shows the FPS box).
 */
export function useMenuCore({ lang = 'de', fpsEnabled = true, pc = false } = {}) {
  const [state, dispatch] = useReducer(reducer, null, () => initialState(lang, pc))
  if (state.pc !== pc) dispatch({ type: 'platform', lang, pc })
  const model = useMemo(() => buildModel(state), [state])
  const fps = useFps(fpsEnabled)
  const fontsReady = useMenuFonts()

  // A notification leaves the header after three seconds.
  useEffect(() => {
    if (!state.note) return undefined
    const wait = Math.max(0, state.note.until - Date.now()) + 20
    const timer = setTimeout(() => dispatch({ type: 'expire', now: Date.now() }), wait)
    return () => clearTimeout(timer)
  }, [state.note])

  // The FPS box follows the settings on the "Info & Display" page, as it does in the game.
  const fpsSettings = useMemo(() => {
    const rows = pageRows(state, 'info')
    const find = (label) => rows.find((r) => r.k !== 'section' && r.label === label)
    return {
      menuSize: find('Menu Size')?.idx ?? 0,
      menuSide: find('Menu Position')?.idx ?? 0,
      on: find('FPS Counter')?.on ?? true,
      col: find('FPS Position X')?.val ?? 26,
      row: find('FPS Position Y')?.val ?? 0,
      size: find('FPS Size')?.idx ?? 1,
      style: find('FPS Style')?.idx ?? 0,
    }
  }, [state])

  return { state, dispatch, model, fps, fpsSettings, fontsReady }
}
