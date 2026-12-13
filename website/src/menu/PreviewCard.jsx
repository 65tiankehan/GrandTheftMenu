// The info card next to the panel: the picture, the name, the price and the rating bars.
// A port of DrawPreviewRef in menu/render/vice_ui.cpp, including the short glass piece that
// joins it to the panel (the "dock").
//
// It shows while a vehicle row is selected. On the page it also leans towards the pointer.
import { useRef } from 'react'
import { CARD, CARD_CANVAS, COL, FONT, glassFill, shadow } from './theme.js'
import { fontStyle, measure } from './text.js'
import Lightning from './Lightning.jsx'

export default function PreviewCard({ preview, bars }) {
  const box = useRef(null)
  if (!preview) return null

  const left = CARD.textX
  const right = CARD.textRight
  const hasPicture = !!preview.img
  const titleY = hasPicture ? CARD.pic.y + CARD.pic.h + 5 : CARD.y + 14
  const lineY = titleY + 21
  const barsY = lineY + 21
  // Name and price share a line only when both fit, exactly as the renderer decides it.
  const both = !!preview.sub
    && measure(FONT.nav, preview.sub) + measure(FONT.nav, preview.line || '') + 10 <= right - left

  const lean = (event) => {
    const rect = box.current.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1
    box.current.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`
  }
  const level = () => {
    box.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)'
  }

  return (
    <div
      ref={box}
      className="absolute"
      onPointerMove={lean}
      onPointerLeave={level}
      style={{
        left: CARD_CANVAS.x, top: CARD_CANVAS.y, width: CARD_CANVAS.w, height: CARD_CANVAS.h, zIndex: 2,
        transition: 'transform .35s cubic-bezier(.2,.8,.2,1)',
      }}
    >
      {/* the glass */}
      <div data-drag className="gtm-glass absolute" style={{
        left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: CARD.r,
        background: glassFill,
        boxShadow: shadow(COL.accent, 'rgba(255,24,139,0.40)', 'rgba(255,24,139,0.55)', 9),
      }} />
      <div className="pointer-events-none absolute overflow-hidden"
        style={{ left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: CARD.r }}>
        <Lightning w={CARD.w} h={CARD.h} r={CARD.r} seed={23} speed={3.8}
          amplitude={1.8} width={1.1} glow={3.4} dash={0.09} />
      </div>

      {/* the dock: the glass runs on to the panel, over the gap between them */}
      <div className="pointer-events-none absolute" style={{
        left: 0, top: CARD.dockY, width: CARD.x + 3, height: CARD.dockH,
        background: glassFill,
        borderTop: '1px solid rgba(255,24,139,0.67)',
        borderBottom: '1px solid rgba(255,24,139,0.67)',
      }} />

      {hasPicture && (
        <div className="gtm-preview-pic absolute overflow-hidden" style={{
          left: CARD.pic.x, top: CARD.pic.y, width: CARD.pic.w, height: CARD.pic.h, borderRadius: 9,
          background: 'linear-gradient(to right, rgba(96,18,74,0.667), rgba(40,14,58,0.667))',
          boxShadow: 'inset 0 0 0 1px rgba(255,24,139,0.588), inset 0 0 4px rgba(255,24,139,0.45)',
        }}>
          <img
            key={preview.img}
            src={`${import.meta.env.BASE_URL}ui/${preview.folder || 'vehicles'}/${preview.img}`}
            alt={preview.title}
            draggable={false}
            className="gtm-fade-in absolute inset-0 h-full w-full object-contain"
          />
        </div>
      )}

      <span className="gtm-text absolute truncate" style={{
        ...fontStyle(FONT.item), left, top: titleY, maxWidth: right - left, color: COL.textTitle,
      }}>
        {preview.title}
      </span>
      {preview.sub && (!preview.line || both) && (
        <span className="gtm-text absolute truncate" style={{
          ...fontStyle(FONT.nav), left, maxWidth: right - left, top: lineY, color: COL.textLight, opacity: 200 / 255,
        }}>
          {preview.sub}
        </span>
      )}
      {preview.line && (
        <span className="gtm-text absolute" style={{
          ...fontStyle(FONT.nav), top: lineY, color: COL.accent,
          ...(both ? { right: CARD_CANVAS.w - right } : { left }),
        }}>
          {preview.line}
        </span>
      )}

      {bars.map((bar, i) => {
        const top = barsY + i * 17
        const trackW = right - CARD.barX
        const fill = Math.round((trackW * bar.v) / 255)
        return (
          <div key={bar.label}>
            <span className="gtm-text absolute truncate" style={{
              ...fontStyle(FONT.nav), left, top, width: CARD.barX - 4 - left,
              color: COL.textLight, opacity: 205 / 255,
            }}>
              {bar.label}
            </span>
            <span className="absolute rounded-[2px]" style={{
              left: CARD.barX, top: top + 9, width: trackW, height: 4, background: 'rgba(255,255,255,0.133)',
            }} />
            <span className="absolute rounded-[2px]" style={{
              left: CARD.barX, top: top + 9, width: fill, height: 4,
              background: `linear-gradient(to right, ${COL.accentDark}, ${COL.accent})`,
              transition: 'width .22s cubic-bezier(.2,.8,.2,1)',
            }} />
          </div>
        )
      })}
    </div>
  )
}
