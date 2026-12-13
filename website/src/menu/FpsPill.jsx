// The FPS box, as DrawFps draws it: a glass pill with the number, the unit and a bar up to 60,
// or the number on its own. It sits on a grid of 128 px tiles (64 units), set in Info & Display.
import { COL, FONT, glassFill } from './theme.js'
import { fontStyle } from './text.js'

const TILE = 64

export default function FpsPill({ fps, col, row, size, style }) {
  const tilesW = size === 0 ? 1 : 2
  const tilesH = size === 2 ? 2 : 1
  const x = Math.min(col, 30 - tilesW) * TILE
  const y = Math.min(row, 16 - tilesH) * TILE
  const w = tilesW * TILE
  const h = tilesH * TILE
  const value = Math.max(0, Math.min(999, Math.round(fps)))
  const part = Math.min(60, value) / 60

  if (style === 1) {
    // "Number": no card, a dark outline so the digits read on any picture.
    const outline = '0 0 2px #08070c, 1px 1px 0 #08070c, -1px -1px 0 #08070c, 1px -1px 0 #08070c, -1px 1px 0 #08070c'
    return (
      <div className="pointer-events-none absolute flex items-end justify-center gap-[6px]"
        style={{ left: x, top: y, width: w, height: h }}>
        <span className="gtm-text" style={{ ...fontStyle(FONT.title), color: COL.textTitle, textShadow: outline }}>
          {value}
        </span>
        <span className="gtm-text uppercase" style={{
          ...fontStyle(FONT.small), color: 'rgb(236,235,241)', marginBottom: 2, textShadow: outline,
        }}>
          FPS
        </span>
      </div>
    )
  }

  const numH = FONT.title.cell
  const gap = 12
  const barH = 3
  const top = Math.round((h - (numH + gap + barH)) / 2) - 2
  return (
    <div className="gtm-glass pointer-events-none absolute" style={{
      left: x, top: y, width: w, height: h, borderRadius: 16,
      background: glassFill,
      boxShadow: 'inset 0 0 0 1px rgba(255,24,139,0.35), 0 0 8px rgba(255,24,139,0.25)',
    }}>
      <div className="absolute flex items-end justify-center gap-[8px]" style={{ left: 0, top, width: w, height: numH }}>
        <span className="gtm-text" style={{ ...fontStyle(FONT.title), color: COL.textTitle }}>{value}</span>
        <span className="gtm-text uppercase" style={{
          ...fontStyle(FONT.small), color: 'rgb(236,235,241)', opacity: 145 / 255, marginBottom: 2,
        }}>
          FPS
        </span>
      </div>
      <span className="absolute rounded-[1px]"
        style={{ left: 14, right: 14, top: top + numH + gap, height: barH, background: 'rgba(255,255,255,0.133)' }} />
      <span className="absolute rounded-[1px]" style={{
        left: 14, top: top + numH + gap, width: (w - 28) * part, height: barH,
        background: COL.accent, opacity: 235 / 255, transition: 'width .3s ease-out',
      }} />
    </div>
  )
}
