// The sidebar: the glass with its neon frame, the logo standing out of it at the top and the
// right, the categories, and the welcome motif at the bottom. A port of DrawSidebarRef in
// menu/render/vice_ui.cpp.
//
// The L1 / R1 line and every category are buttons here, so the menu can be driven with the mouse.
import { COL, FONT, GLASS, LOGO, NAV, SIDE_CANVAS, WELCOME, glassFill, shadow } from './theme.js'
import { fontStyle } from './text.js'
import { Icon } from './Glyphs.jsx'
import Lightning from './Lightning.jsx'

export default function Sidebar({ m, dispatch }) {
  const previous = m.pc ? 'Q' : 'L1'
  const nextKey = m.pc ? 'E' : 'R1'
  const x0 = GLASS.x
  const x1 = GLASS.x + GLASS.w

  return (
    <div className="absolute" style={{
      left: SIDE_CANVAS.x, top: SIDE_CANVAS.y, width: SIDE_CANVAS.w, height: SIDE_CANVAS.h, zIndex: 3,
    }}>
      {/* the glass: dragging it moves the whole menu */}
      <div data-drag className="gtm-glass absolute" style={{
        left: x0, top: GLASS.y, width: GLASS.w, height: GLASS.h, borderRadius: GLASS.r,
        background: glassFill,
        boxShadow: shadow(COL.neon, 'rgba(255,40,96,0.85)', 'rgba(255,40,96,0.95)', 14),
      }} />
      <div className="pointer-events-none absolute overflow-hidden"
        style={{ left: x0, top: GLASS.y, width: GLASS.w, height: GLASS.h, borderRadius: GLASS.r }}>
        <Lightning w={GLASS.w} h={GLASS.h} r={GLASS.r} seed={3} speed={5.4}
          colour="#ff3b6e" amplitude={1.9} width={1.2} glow={4} dash={0.07} />
      </div>
      <div key={m.surge} className="gtm-surge pointer-events-none absolute" style={{
        left: x0, top: GLASS.y, width: GLASS.w, height: GLASS.h, borderRadius: GLASS.r,
      }} />

      {/* the welcome motif sits on the bottom of the glass */}
      <img src={`${import.meta.env.BASE_URL}ui/welcome.png`} alt="" draggable={false} data-drag className="pointer-events-auto absolute"
        style={{ left: WELCOME.x, top: WELCOME.y, width: WELCOME.w, height: WELCOME.h }} />

      {/* the logo: its glow and shadow reach past the glass, at the top and to the right */}
      <img src={`${import.meta.env.BASE_URL}ui/logo.png`} alt="GrandTheftMenu VI" draggable={false} data-drag
        className="gtm-logo absolute"
        style={{ left: LOGO.x, top: LOGO.y, width: LOGO.w, height: LOGO.h, zIndex: 2 }} />

      {/* L1 and R1 step through the categories; the rule between them is the renderer's */}
      <div className="absolute flex items-center" style={{
        left: x0 + 18, top: NAV.headY, width: x1 - 18 - (x0 + 18), height: 20, gap: 8,
      }}>
        <span role="button" className="gtm-cap" title={previous} style={{ width: 26, height: 20 }}
          onClick={() => dispatch({ type: 'category', dir: -1 })}>
          <span className="gtm-text" style={{ ...fontStyle(FONT.cond), color: '#f4f3f9' }}>{previous}</span>
        </span>
        <span className="flex-1" style={{ height: 1, background: 'rgba(255,255,255,0.196)' }} />
        <span role="button" className="gtm-cap" title={nextKey} style={{ width: 26, height: 20 }}
          onClick={() => dispatch({ type: 'category', dir: 1 })}>
          <span className="gtm-text" style={{ ...fontStyle(FONT.cond), color: '#f4f3f9' }}>{nextKey}</span>
        </span>
      </div>

      {/* the categories */}
      {m.tabs.map((tab, i) => {
        const cy = NAV.y + i * NAV.pitch * (m.pc ? Math.min(1.35, 11 / (m.tabs.length - 1)) : 1)
        const next = m.tabs[i + 1]
        return (
          <div
            key={tab.id}
            role="button"
            className="gtm-nav absolute"
            onClick={() => dispatch({ type: 'selectCategory', index: i })}
            style={{ left: NAV.x, top: cy - NAV.h / 2, width: NAV.right - NAV.x, height: NAV.h }}
          >
            {tab.active ? (
              <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[6px]" style={{
                background: `linear-gradient(to right, ${COL.navSelA}, ${COL.navSelB})`,
                boxShadow: `inset 0 0 0 1px ${COL.navSelRim}, inset 0 0 6px rgba(255,104,148,0.35)`,
              }}>
                <Lightning w={NAV.right - NAV.x} h={NAV.h} r={6} seed={11 + i} speed={1.6}
                  amplitude={1.9} width={0.9} glow={2.6} dash={0.2} colour="#ff5fae" />
              </span>
            ) : (
              <>
                <span className="gtm-nav-hover" />
                <span className="gtm-nav-bar" />
              </>
            )}
            <Icon id={tab.icon} variant={1} x={NAV.iconX - NAV.x} y={(NAV.h - 20) / 2}
              color={COL.white} alpha={tab.active ? 1 : 235 / 255} />
            <span className="gtm-text gtm-nav-text absolute truncate" style={{
              ...fontStyle(FONT.nav),
              left: NAV.textX - NAV.x,
              top: (NAV.h - FONT.nav.cell) / 2,
              width: NAV.textRight - NAV.textX,
              color: COL.white,
              opacity: tab.active ? 1 : 238 / 255,
            }}>
              {tab.name}
            </span>
            {tab.dot && (
              <span className="pointer-events-none absolute rounded-full" style={{
                left: NAV.dotX - NAV.x - 2.5, top: NAV.h / 2 - 2.5, width: 5, height: 5, background: COL.amber,
              }} />
            )}
            {!tab.active && next && !next.active && (
              <span className="pointer-events-none absolute" style={{
                left: NAV.iconX - NAV.x, top: NAV.h, width: NAV.textRight - NAV.iconX - 6, height: 1,
                background: 'rgba(255,255,255,0.063)',
              }} />
            )}
          </div>
        )
      })}
    </div>
  )
}
