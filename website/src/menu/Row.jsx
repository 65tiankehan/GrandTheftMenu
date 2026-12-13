// One row of the list: a port of DrawRow in menu/render/vice_ui.cpp.
//
// A row is a heading, a line of buttons, or a label on the left with a control on the right. The
// controls end at PANEL_CTRL_RIGHT and grow leftwards, exactly as the renderer places them.
import { COL, FONT, PANEL, PANEL_CTRL_RIGHT, ROW_SUBTITLE } from './theme.js'
import { fontStyle } from './text.js'
import { Glyph, Icon, KeyCap } from './Glyphs.jsx'
import { parseKeys } from './keyRows.js'
import { itemH } from './anim.js'

const CHEV = { w: 9, h: 13 }

// The stars of a wanted level: 16 units each, 17 apart (19 when there are fewer than six).
function Stars({ count, value }) {
  const stepBy = count >= 6 ? 17 : 19
  return (
    <span className="relative inline-block flex-none" style={{ width: count * stepBy - (stepBy - 16), height: 16 }}>
      {Array.from({ length: count }, (_, i) => (
        <Glyph key={i} name="star" x={i * stepBy} y={0} w={16} h={16}
          color={COL.white} alpha={i < value ? 1 : 58 / 255} />
      ))}
    </span>
  )
}

// The slider: a 64 unit track, the filled part in the accent colour, a white knob.
// Dragging it sets the value, which the renderer cannot do but a mouse should.
function Slider({ row, onSet }) {
  const span = row.max - row.min
  const part = span > 0 ? (row.val - row.min) / span : 1
  const fill = Math.max(0, Math.min(PANEL.sliderW, Math.round(part * PANEL.sliderW)))

  const drag = (event) => {
    const box = event.currentTarget.getBoundingClientRect()
    const set = (clientX) => onSet((clientX - box.left) / (box.width || 1))
    set(event.clientX)
    const move = (e) => set(e.clientX)
    const stop = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', stop)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', stop)
    event.stopPropagation()
  }

  return (
    <span
      className="gtm-slider relative inline-block flex-none"
      style={{ width: PANEL.sliderW, height: 16, cursor: 'ew-resize' }}
      onPointerDown={drag}
    >
      <span className="absolute left-0 right-0 rounded-[2px]"
        style={{ top: 5, height: 5, background: COL.textLight, opacity: 48 / 255 }} />
      {fill > 0 && (
        <span className="absolute left-0 rounded-[2px]" style={{ top: 5, height: 5, width: fill, background: COL.accent }} />
      )}
      <span className="gtm-knob absolute rounded-full"
        style={{ width: 8, height: 8, top: 3.5, left: fill - 4, background: COL.white }} />
    </span>
  )
}

function Toggle({ on }) {
  return (
    <span
      className="gtm-switch relative inline-block flex-none rounded-full"
      style={{
        width: 42,
        height: 22,
        background: on ? `linear-gradient(to right, ${COL.accent}, ${COL.accentDark})` : COL.toggleOff,
      }}
    >
      <span
        className="gtm-knob absolute rounded-full"
        style={{ width: 17, height: 17, top: 2.5, left: on ? 22.5 : 2.5, background: on ? COL.white : COL.knobOff }}
      />
    </span>
  )
}

// The controls on the right of a row. `step` moves the value with the chevrons.
function Controls({ row, selected, onStep, onSet }) {
  const arrow = (dir, alpha) => (
    <span
      key={dir < 0 ? 'prev' : 'next'}
      className="gtm-step flex-none"
      role="button"
      onPointerDown={(e) => { e.stopPropagation() }}
      onClick={(e) => { e.stopPropagation(); onStep(dir) }}
      style={{ padding: '4px 2px', cursor: 'pointer' }}
    >
      <Glyph flow name={dir < 0 ? 'chev-left' : 'chev-right'} w={CHEV.w} h={CHEV.h} color={COL.textLight} alpha={alpha} />
    </span>
  )
  const value = (text) => (
    <span key="value" className="gtm-text flex-none truncate" style={{ ...fontStyle(FONT.nav), color: COL.textLight, maxWidth: 170 }}>
      {text}
    </span>
  )

  switch (row.k) {
    case 'toggle':
      return { gap: 12, nodes: [<Toggle key="t" on={row.on} />] }
    case 'int': {
      if (row.style === 'stars') {
        const count = row.max > 0 && row.max <= 6 ? row.max : 6
        return { gap: 10, inner: 7, nodes: [arrow(-1, 0.45), <Stars key="s" count={count} value={row.val} />, arrow(1, 0.45)] }
      }
      if (row.style === 'slider') {
        return {
          gap: 10,
          inner: 9,
          nodes: [arrow(-1, 0.45), <Slider key="s" row={row} onSet={onSet} />, value(`${row.val}`), arrow(1, 0.45)],
        }
      }
      return { gap: 10, inner: 7, nodes: [arrow(-1, 0.45), value(`${row.val}`), arrow(1, 0.45)] }
    }
    case 'list':
      return { gap: 10, inner: 7, nodes: [arrow(-1, 0.45), value(row.value), arrow(1, 0.45)] }
    case 'spawn':
      // The selected row says what will happen; the others only show a chevron.
      return selected
        ? {
          gap: 10,
          nodes: [
            <span key="v" className="gtm-text flex-none uppercase"
              style={{ ...fontStyle(FONT.nav), color: COL.textDark, opacity: 185 / 255 }}>
              {row.value}
            </span>,
          ],
        }
        : { gap: 8, nodes: [<Glyph key="c" flow name="chev-right" w={CHEV.w} h={CHEV.h} color={COL.textLight} alpha={88 / 255} />] }
    case 'submenu':
      return {
        gap: 8,
        nodes: [<Glyph key="c" flow name="chev-right" w={CHEV.w} h={CHEV.h}
          color={selected ? COL.textDark : COL.textLight} alpha={selected ? 175 / 255 : 88 / 255} />],
      }
    case 'fold':
      return {
        gap: 8,
        nodes: [row.on
          ? <Glyph key="d" flow name="chev-down" w={13} h={9} color={selected ? COL.textDark : COL.textLight} alpha={selected ? 200 / 255 : 150 / 255} />
          : <Glyph key="r" flow name="chev-right" w={CHEV.w} h={CHEV.h} color={selected ? COL.textDark : COL.textLight} alpha={selected ? 200 / 255 : 150 / 255} />],
      }
    default:
      return { gap: 0, nodes: [] }
  }
}

export default function Row({ row, selected, subtitle, onStep, onSet }) {
  const h = itemH(row.k)
  const inner = row.inner ? PANEL.innerX : 0

  if (row.k === 'section') {
    return (
      <div className="absolute" style={{ left: 0, top: 0, width: PANEL.w, height: h }}>
        <span className="gtm-text absolute uppercase"
          style={{ ...fontStyle(FONT.nav), left: PANEL.padL + inner, top: 9, color: COL.accent, opacity: 225 / 255 }}>
          {row.text}
        </span>
      </div>
    )
  }

  if (row.k === 'keys') {
    const parts = parseKeys(row.keys)
    return (
      <div className="absolute" style={{ left: 0, top: 0, width: PANEL.w, height: h }}>
        <span className="absolute"
          style={{ left: PANEL.padL + 11, top: 0, width: 2, height: h, background: COL.accent, opacity: 150 / 255 }} />
        <div className="absolute flex items-center"
          style={{ left: PANEL.padL + PANEL.keysX, right: PANEL_CTRL_RIGHT, top: 0, height: h }}>
          <span className="gtm-text min-w-0 flex-1 truncate"
            style={{ ...fontStyle(FONT.nav), color: COL.textDim, opacity: 235 / 255 }}>
            {row.text}
          </span>
          <span className="ml-2 flex flex-none items-center gap-[2px]">
            {parts.map((part, i) => {
              if (part.key) return <KeyCap key={i} token={part.key} />
              const text = part.word ?? part.text
              return (
                <span key={i} className="gtm-text" style={{ ...fontStyle(FONT.nav), color: COL.textLight, opacity: 235 / 255 }}>
                  {text}
                </span>
              )
            })}
          </span>
        </div>
      </div>
    )
  }

  const fg = selected ? COL.textDark : COL.textLight
  const { nodes, gap, inner: innerGap } = Controls({ row, selected, onStep, onSet })
  const labelTop = ROW_SUBTITLE && subtitle ? 4 : (h - FONT.item.cell) / 2

  return (
    <div className="absolute" style={{ left: 0, top: 0, width: PANEL.w, height: h }}>
      {row.icon ? (
        <Icon id={row.icon} variant={1} x={PANEL.padL + inner} y={(h - PANEL.iconU) / 2} color={fg} />
      ) : (
        <span className="absolute rounded-full" style={{
          left: PANEL.padL + inner + PANEL.iconU / 2 - 2.5,
          top: h / 2 - 2.5,
          width: 5,
          height: 5,
          background: selected ? COL.white : COL.accent,
          opacity: selected ? 1 : 170 / 255,
        }} />
      )}

      <div className="gtm-label absolute" style={{ left: PANEL.textX + inner, right: PANEL_CTRL_RIGHT, top: 0, height: h }}>
        <div className="flex h-full items-center">
          <div className="min-w-0 flex-1" style={{ marginRight: gap }}>
            <div className="gtm-text truncate" style={{ ...fontStyle(FONT.item), color: fg, marginTop: labelTop - (h - FONT.item.cell) / 2 }}>
              {row.text}
            </div>
            {ROW_SUBTITLE && subtitle && (
              <div className="gtm-text truncate"
                style={{ ...fontStyle(FONT.nav), fontSize: 13, height: 16, lineHeight: '16px', color: COL.textDim, opacity: 0.85 }}>
                {subtitle}
              </div>
            )}
          </div>
          {nodes.length > 0 && (
            <span className="flex flex-none items-center" style={{ gap: innerGap ?? 7 }}>{nodes}</span>
          )}
        </div>
      </div>
    </div>
  )
}
