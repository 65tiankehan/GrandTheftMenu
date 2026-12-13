// The panel: glass with its neon frame, the header, the list of rows, the A-Z strip, the page
// counter and the button legend. A port of DrawMenuFrame, DrawHeaderRef, DrawMenu, DrawAz,
// DrawPagerRef and DrawPrompts in menu/render/vice_ui.cpp.
//
// Everything inside is placed in the panel canvas's units, the same numbers the renderer uses.
import { useCallback, useLayoutEffect, useMemo, useRef } from 'react'
import {
  COL, FONT, GLASS, PANEL, PANEL_BODY_BOT, PANEL_CANVAS, PANEL_CARD_H,
  PANEL_HEADER_BOT, PANEL_PAGER_TOP, ROW_SUBTITLE, glassFill, shadow,
} from './theme.js'
import { fontStyle, splitForWidth } from './text.js'
import { FaceButton, Glyph, VectorIcon } from './Glyphs.jsx'
import Lightning from './Lightning.jsx'
import Row from './Row.jsx'
import { contentLayout, itemH, makeAnim, updateAnim } from './anim.js'
import { describe } from './lang.js'

const PASSIVE = new Set(['section', 'keys'])
// The one gradient of the glass starts at the top of the sidebar's glass, which is 20 units above
// this canvas (the canvas begins at kMenuOy = 88, the glass at kGlassY = 68).
const GLASS_TOP = GLASS.y - 88

function Glass({ surge }) {
  return (
    <>
      {/* The panel's box reaches 40 units to the left, where the sidebar covers it: one shape. */}
      <div
        data-drag
        className="gtm-glass absolute"
        style={{
          left: -40,
          top: PANEL.y,
          width: PANEL.w + 40,
          height: PANEL.h,
          borderRadius: PANEL.r,
          background: glassFill,
          backgroundSize: `100% ${GLASS.h}px`,
          backgroundPosition: `0 ${GLASS_TOP - PANEL.y}px`,
          backgroundRepeat: 'no-repeat',
          boxShadow: shadow(COL.accent, 'rgba(255,24,139,0.40)', 'rgba(255,24,139,0.55)', 9),
        }}
      />
      <div className="pointer-events-none absolute overflow-hidden"
        style={{ left: -40, top: PANEL.y, width: PANEL.w + 40, height: PANEL.h, borderRadius: PANEL.r }}>
        <Lightning w={PANEL.w + 40} h={PANEL.h} r={PANEL.r} seed={7} speed={4.6}
          colour="#ff2f93" amplitude={1.8} width={1.2} glow={4} dash={0.07} />
      </div>
      {/* GlassPx: the sidebar throws a shadow on the panel's left edge, and a little of its light. */}
      <div className="pointer-events-none absolute" style={{
        left: 0, top: PANEL.y, width: 20, height: PANEL.h,
        background: 'linear-gradient(to right, rgba(2,1,4,0.59), rgba(2,1,4,0.33) 38%, rgba(2,1,4,0) 100%)',
      }} />
      <div className="pointer-events-none absolute" style={{
        left: 0, top: PANEL.y, width: 8, height: PANEL.h,
        background: 'linear-gradient(to right, rgba(255,40,96,0.27), rgba(255,40,96,0.07) 55%, rgba(255,40,96,0))',
      }} />
      {/* a short flare over the whole frame when something is switched */}
      <div key={surge} className="gtm-surge pointer-events-none absolute" style={{
        left: -40, top: PANEL.y, width: PANEL.w + 40, height: PANEL.h, borderRadius: PANEL.r,
      }} />
    </>
  )
}

// The grip: drag it to move the menu, double-click to put it back where it started.
function Grip({ onReset, title }) {
  return (
    <div
      data-drag
      className="gtm-grip absolute"
      title={title}
      onDoubleClick={onReset}
      style={{ left: PANEL.w - 36, top: PANEL.y + 13, width: 18, height: 10 }}
    >
      {[0, 1].map((r) => [0, 1, 2].map((c) => (
        <span key={`${r}${c}`} className="absolute rounded-full"
          style={{ left: c * 7, top: r * 6, width: 3, height: 3, background: 'rgba(255,255,255,0.45)' }} />
      )))}
    </div>
  )
}

function Header({ m, onReset, onBack, gripTitle }) {
  const left = PANEL.headX
  const right = PANEL.w - 16
  const top = PANEL.y
  const lines = m.subIsNote ? [] : splitForWidth(m.desc, right - left, FONT.nav)
  return (
    <>
      {/* the two slanted bars in front of the path */}
      {[0, 1].map((k) => (
        <span key={k} className="pointer-events-none absolute" style={{
          left: left + k * 7, top: top + 13, width: 3.5, height: 10,
          background: COL.accent, transform: 'skewX(-28.8deg)', transformOrigin: '0 100%',
        }} />
      ))}
      <span data-drag className="gtm-text absolute uppercase"
        style={{ ...fontStyle(FONT.nav), left: left + 24, top: top + 8, color: COL.accent }}>
        {m.subtitle}
      </span>

      {m.depth > 0 && (
        <span role="button" className="gtm-btn absolute" onClick={onBack}
          style={{ left: left - 5, top: top + 32, width: 19, height: 22, padding: '4px 5px' }}>
          <Glyph flow name="chev-left" w={9} h={13} color={COL.textTitle} alpha={200 / 255} />
        </span>
      )}
      <span data-drag className="gtm-text absolute truncate" style={{
        ...fontStyle(FONT.head), left: left + (m.depth > 0 ? 15 : 0), top: top + 26,
        maxWidth: right - left - (m.depth > 0 ? 15 : 0), color: COL.textTitle,
      }}>
        {m.title}
      </span>

      {m.subIsNote ? (
        <>
          <span className="absolute rounded-full"
            style={{ left: left + 0.5, top: top + 69.5, width: 7, height: 7, background: COL.accent }} />
          <span className="gtm-text absolute truncate" style={{
            ...fontStyle(FONT.nav), left: left + 15, top: top + 63, maxWidth: right - left - 15,
            color: COL.textLight, opacity: 245 / 255,
          }}>
            {m.noteLine}
          </span>
        </>
      ) : (
        lines.map((line, i) => (
          <span key={i} className="gtm-text absolute" style={{
            ...fontStyle(FONT.nav), left,
            top: lines.length === 1 ? top + 64 : i === 0 ? top + 57 : top + 74,
            color: 'rgb(236,235,242)', opacity: 225 / 255,
          }}>
            {line}
          </span>
        ))
      )}

      <span className="pointer-events-none absolute" style={{
        left: 14, top: top + PANEL.headerH - 2, width: right - 14, height: 1, background: 'rgba(255,255,255,0.133)',
      }} />
      <Grip onReset={onReset} title={gripTitle} />
    </>
  )
}

// The A-Z strip of a long sorted list. L2 / R2 and a click on a letter jump to it.
function LetterBar({ m, dispatch }) {
  const top = PANEL_HEADER_BOT
  const current = m.rows[m.selected] ? m.rows[m.selected].text.charAt(0).toUpperCase() : ''
  const at = Math.max(0, m.letters.indexOf(current))
  const window_ = Math.min(m.letters.length, 9)
  const start = Math.max(0, Math.min(at - Math.floor(window_ / 2), m.letters.length - window_))
  const r2 = PANEL.w - PANEL.padR - 26
  const l2 = r2 - 32
  return (
    <>
      {[['L2', l2, -1], ['R2', r2, 1]].map(([label, x, dir]) => (
        <span key={label} role="button" className="gtm-cap absolute"
          onClick={() => dispatch({ type: 'letter', dir })}
          style={{ left: x, top: top + 7, width: 26, height: 21 }}>
          <span className="gtm-text" style={{ ...fontStyle(FONT.cond), color: '#f4f3f9' }}>{label}</span>
        </span>
      ))}
      <span className="gtm-text absolute" style={{
        ...fontStyle(FONT.nav), right: PANEL_CANVAS.w - (l2 - 7), top: top + 8,
        color: 'rgb(236,235,241)', opacity: 130 / 255,
      }}>
        {m.jump}
      </span>
      <div className="absolute flex items-center gap-[11px]" style={{ left: PANEL.padL, top: top + 8, height: 20 }}>
        {m.letters.slice(start, start + window_).map((letter, i) => {
          const isCurrent = start + i === at
          return (
            <span key={letter + i} role="button" className="gtm-letter relative gtm-text"
              onClick={() => dispatch({ type: 'jumpToLetter', letter })}
              style={{
                ...fontStyle(FONT.nav),
                color: isCurrent ? '#f4f3f8' : 'rgb(236,235,241)',
                opacity: isCurrent ? 1 : 92 / 255,
              }}>
              {letter}
              {isCurrent && (
                <span className="absolute rounded-[1px]"
                  style={{ left: -1, right: -1, top: 20, height: 3, background: COL.accent }} />
              )}
            </span>
          )
        })}
      </div>
      <span className="pointer-events-none absolute"
        style={{ left: 0, top: top + PANEL.azH - 1, width: PANEL.w, height: 1, background: 'rgba(255,255,255,0.07)' }} />
    </>
  )
}

// "n / N" with the line under it. Both chevrons move the selection.
function Pager({ m, dispatch }) {
  const top = PANEL_PAGER_TOP
  const fill = m.selTotal > 0 ? Math.round((398 * m.selPos) / m.selTotal) : 0
  const arrow = (dir) => (
    <span role="button" className="gtm-btn absolute"
      onClick={() => dispatch({ type: 'move', dir })}
      style={{ left: dir < 0 ? 10 : PANEL.w - 32, top: top + 1, width: 22, height: 22, padding: '4.5px 6.5px' }}>
      <Glyph flow name={dir < 0 ? 'chev-left' : 'chev-right'} w={9} h={13} color={COL.white} alpha={150 / 255} />
    </span>
  )
  return (
    <>
      <span className="gtm-text absolute left-0 w-full text-center"
        style={{ ...fontStyle(FONT.nav), top, color: COL.textLight, opacity: 235 / 255, width: PANEL.w }}>
        {`${m.selPos} / ${m.selTotal}`}
      </span>
      {arrow(-1)}
      {arrow(1)}
      <span className="pointer-events-none absolute"
        style={{ left: 16, top: top + 22, width: 398, height: 2, background: 'rgba(255,255,255,0.141)' }} />
      <span className="pointer-events-none absolute"
        style={{ left: 16, top: top + 22, width: fill, height: 2, background: COL.accent, transition: 'width .18s ease-out' }} />
    </>
  )
}

// The legend under the panel: label, then the button, laid out from the right (DrawPrompts).
function Legend({ prompts, pc }) {
  const key = text => <kbd className="gtm-key-hint">{text}</kbd>
  const dpad = (name, w, h) => (
    <span className="relative flex items-center" style={{ width: w, height: 19 }}>
      <VectorIcon id={name} w={w} h={h} color="#f0f0f6" style={{ position: 'absolute', left: 0, top: (19 - h) / 2 }} />
    </span>
  )
  const entries = [
    [prompts.move, pc ? key('↑ ↓') : dpad('dpad-updown', 19, 19)],
    [prompts.adjust, pc ? key('← →') : dpad('dpad', 36, 23)],
    [prompts.more, pc ? key('→') : dpad('dpad-right', 19, 19)],
    [prompts.action, pc ? key('Enter') : <FaceButton key="x" kind="cross" shadow size={19} />],
    [prompts.back, pc ? key('Esc') : <FaceButton key="o" kind="circle" shadow size={19} />],
  ].filter(([label]) => label)
  return (
    <div className="absolute flex items-center"
      style={{ right: PANEL_CANVAS.w - 427, top: PANEL_CARD_H + 12, height: 20 }}>
      {entries.map(([label, button], i) => (
        <span key={label + i} className="flex items-center"
          style={{ gap: PANEL.promptIcon, marginLeft: i ? PANEL.promptGap : 0 }}>
          <span className="gtm-text uppercase" style={{
            ...fontStyle(FONT.cond), color: '#f4f4f6',
            textShadow: '1px 2px 0 rgba(8,7,12,1), -1px 1px 0 rgba(8,7,12,.92), -1px -1px 0 rgba(8,7,12,.84), 1px -1px 0 rgba(8,7,12,.84)',
          }}>
            {label}
          </span>
          {button}
        </span>
      ))}
    </div>
  )
}

// Keeps the list scrolling and the selection bar moving, one step per frame, off React's render
// path: the positions go straight onto the elements.
function useListAnimation(key, geo, refs) {
  useLayoutEffect(() => {
    const { anim, body, wrap, pill, thumb } = refs
    const trackH = geo.viewH - 20
    let frame = 0
    const run = (now) => {
      const r = updateAnim(anim.current, geo, now)
      if (wrap.current) wrap.current.style.transform = `translate3d(0, ${-r.vis}px, 0)`
      if (pill.current) pill.current.style.transform = `translate3d(0, ${r.barTop + 1}px, 0)`
      if (thumb.current && r.scrolls && r.maxScroll > 0) {
        const thumbH = Math.min(trackH, Math.max(32, Math.round((trackH * geo.viewH) / geo.contentH)))
        thumb.current.style.transform = `translate3d(0, ${((trackH - thumbH) * r.vis) / r.maxScroll}px, 0)`
      }
      if (body.current) {
        const fade = Math.min(r.fadeH, geo.viewH / 2)
        const mask = r.fadeTop > 0 || r.fadeBot > 0
          ? `linear-gradient(to bottom, rgba(0,0,0,${1 - r.fadeTop}) 0px, #000 ${fade}px,`
            + ` #000 calc(100% - ${fade}px), rgba(0,0,0,${1 - r.fadeBot}) 100%)`
          : 'none'
        body.current.style.maskImage = mask
        body.current.style.webkitMaskImage = mask
      }
      if (r.animating) frame = requestAnimationFrame(run)
    }
    run(performance.now())
    return () => cancelAnimationFrame(frame)
    // `key` stands for geo; the loop restarts whenever the list or the selection changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
}

export default function Panel({ m, dispatch, lang, onReset, gripTitle }) {
  const bodyTop = PANEL_HEADER_BOT + (m.letterNav ? PANEL.azH : 0)
  const viewH = PANEL_BODY_BOT - bodyTop
  const layout = useMemo(() => contentLayout(m.rows, m.selected), [m.rows, m.selected])
  const geo = {
    viewH,
    contentH: layout.contentH,
    selTop: layout.selTop,
    selBot: layout.selBot,
    selHdrTop: layout.selHdrTop,
    pageKey: `${m.depth}|${m.pageId}|${m.letterNav}`,
  }
  const key = [geo.pageKey, viewH, layout.contentH, layout.selTop, m.rows.length].join('|')

  const refs = {
    anim: useRef(makeAnim()),
    body: useRef(null),
    wrap: useRef(null),
    pill: useRef(null),
    thumb: useRef(null),
  }
  useListAnimation(key, geo, refs)

  let y = PANEL.contentPadY
  const placed = m.rows.map((row, i) => {
    const top = y
    y += itemH(row.k)
    return { row, i, top }
  })

  const scrolls = layout.contentH > viewH
  const trackH = viewH - 20
  const thumbH = scrolls ? Math.min(trackH, Math.max(32, Math.round((trackH * viewH) / layout.contentH))) : 0
  const selectedRow = m.rows[m.selected]
  const pillLive = selectedRow && !PASSIVE.has(selectedRow.k)

  // A click selects a row; clicking the selected one runs it, as pressing cross would.
  const pick = useCallback((i, row) => {
    if (PASSIVE.has(row.k)) return
    if (i === m.selected) dispatch({ type: 'activate', now: Date.now() })
    else dispatch({ type: 'select', index: i })
  }, [dispatch, m.selected])

  // The hover light follows the pointer across the row.
  const track = useCallback((event) => {
    const box = event.currentTarget.getBoundingClientRect()
    const scale = box.width / PANEL.w || 1
    event.currentTarget.style.setProperty('--gtm-mx', `${(event.clientX - box.left) / scale}px`)
  }, [])

  return (
    <div className="absolute" style={{
      left: PANEL_CANVAS.x, top: PANEL_CANVAS.y, width: PANEL_CANVAS.w, height: PANEL_CANVAS.h,
    }}>
      <Glass surge={m.surge} />
      <Header m={m} onReset={onReset} gripTitle={gripTitle} onBack={() => dispatch({ type: 'back' })} />
      {m.letterNav && m.letters.length > 0 && <LetterBar m={m} dispatch={dispatch} />}

      <div ref={refs.body} className="gtm-body gtm-noscroll absolute left-0 overflow-hidden"
        style={{ top: bodyTop, width: PANEL.w, height: viewH }}>
        {/* the selected row's bar: it moves on its own, behind the rows */}
        {pillLive && (
          <div ref={refs.pill} className="gtm-pill-selected pointer-events-none absolute rounded-[7px]" style={{
            left: PANEL.pillX0, top: 0, width: PANEL.pillX1 - PANEL.pillX0, height: PANEL.rowH - 2,
            background: `linear-gradient(to right, ${COL.selL}, ${COL.selR})`,
            boxShadow: `inset 0 0 0 1px ${COL.accent}, inset 0 0 9px rgba(255,24,139,0.59), 0 0 14px rgba(255,24,139,0.33)`,
          }}>
            <Lightning w={PANEL.pillX1 - PANEL.pillX0} h={PANEL.rowH - 2} r={7}
              seed={m.selected + 1} speed={1.5} amplitude={2.4} width={1.1} glow={3.2} dash={0.17} />
          </div>
        )}

        <div ref={refs.wrap} className="absolute left-0 top-0"
          style={{ width: PANEL.w, height: layout.contentH, willChange: 'transform' }}>
          {placed.map(({ row, i, top }) => {
            const selected = i === m.selected
            const selectable = !PASSIVE.has(row.k)
            const h = itemH(row.k)
            return (
              <div
                key={row.id}
                className={`absolute${selectable ? ' gtm-row' : ''}${selected ? ' is-selected' : ''}`}
                style={{ left: 0, top, width: PANEL.w, height: h, cursor: selectable ? 'pointer' : 'default' }}
                onClick={() => pick(i, row)}
                onPointerMove={selectable ? track : undefined}
              >
                {selectable && !selected && (
                  <>
                    <span className="gtm-pill pointer-events-none absolute rounded-[7px]" style={{
                      left: PANEL.pillX0, top: 1, width: PANEL.pillX1 - PANEL.pillX0, height: h - 2,
                      background: 'rgba(255,255,255,0.031)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.078)',
                    }} />
                    <span className="gtm-shine pointer-events-none absolute" style={{
                      left: PANEL.pillX0, top: 1, width: PANEL.pillX1 - PANEL.pillX0, height: h - 2,
                    }} />
                  </>
                )}
                <Row
                  row={row}
                  selected={selected}
                  subtitle={ROW_SUBTITLE ? describe(lang, row.descPage, row.descLabel) : ''}
                  onStep={(dir) => dispatch({ type: 'adjust', dir, index: i })}
                  onSet={(t) => dispatch({ type: 'setValue', index: i, t })}
                />
              </div>
            )
          })}
        </div>

        {scrolls && (
          <>
            <span className="pointer-events-none absolute rounded-[2px]"
              style={{ left: PANEL.w - 11, top: 10, width: 3, height: trackH, background: 'rgba(255,255,255,0.094)' }} />
            <span ref={refs.thumb} className="pointer-events-none absolute rounded-[2px]"
              style={{ left: PANEL.w - 11, top: 10, width: 3, height: thumbH, background: 'rgba(242,241,246,0.686)' }} />
          </>
        )}

        {m.rows.length === 0 && (
          <span className="gtm-text absolute" style={{
            ...fontStyle(FONT.item), left: PANEL.padL, top: PANEL.contentPadY + 11,
            color: COL.textDim, opacity: 200 / 255,
          }}>
            {m.empty}
          </span>
        )}
      </div>

      <Pager m={m} dispatch={dispatch} />
      <Legend prompts={m.prompts} pc={m.pc} />
    </div>
  )
}
