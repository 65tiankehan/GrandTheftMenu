// Text: the game's font cells as CSS, measuring, and the two line breaks it does
// (TwoLines in menu/render/vice_ui.cpp).
import { FONT } from './theme.js'

// The renderer places a glyph by the top of its cell, so line-height is the cell height.
export function fontStyle(font) {
  return {
    fontFamily: `"${font.family}", sans-serif`,
    fontWeight: font.weight,
    fontSize: font.size,
    lineHeight: `${font.cell}px`,
    height: font.cell,
  }
}

let ctx = null
const cache = new Map()

// Width of a text in units, with the font the menu uses for it.
export function measure(font, text) {
  if (!text) return 0
  const key = `${font.family}|${font.weight}|${font.size}|${text}`
  const hit = cache.get(key)
  if (hit !== undefined) return hit
  if (!ctx) ctx = document.createElement('canvas').getContext('2d')
  ctx.font = `${font.weight} ${font.size}px "${font.family}"`
  const w = ctx.measureText(text).width
  if (cache.size > 4000) cache.clear()
  cache.set(key, w)
  return w
}

// Throw the measurements away when the web fonts arrive, so the first paint is corrected.
export function clearMeasureCache() {
  cache.clear()
}

// TwoLines(): one line when it fits, otherwise cut at the last space that still does.
export function splitForWidth(text, maxW, font = FONT.nav) {
  if (!text) return ['']
  if (measure(font, text) <= maxW) return [text]
  let cut = -1
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === ' ' && measure(font, text.slice(0, i)) <= maxW) cut = i
  }
  if (cut < 0) return [text]
  return [text.slice(0, cut), text.slice(cut + 1)]
}
