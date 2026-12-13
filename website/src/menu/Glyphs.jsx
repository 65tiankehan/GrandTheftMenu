// Icons, glyphs and controller buttons.
//
// The icons and glyphs are the menu's own, traced from its 4 bpp masks into outlines
// (src/menu/vectorArt.js, made by scripts/export_assets.py). Outlines stay sharp however far the
// page is scaled up, which the 40 px masks would not.
import { COL, FONT } from './theme.js'
import { ART } from './vectorArt.js'
import { ICON_FILE } from './iconEnum.js'

export { ICON_FILE }

/** One traced shape at any size. `dim` is the fainter second shape some glyphs carry. */
export function VectorIcon({ id, w, h, color = COL.white, alpha = 1, className = '', style }) {
  const art = ART[id]
  if (!art) return null
  return (
    <svg
      className={`pointer-events-none block ${className}`}
      viewBox={`0 0 ${art.w} ${art.h}`}
      width={w ?? art.w}
      height={h ?? art.h}
      preserveAspectRatio="none"
      style={{ opacity: alpha, overflow: 'visible', ...style }}
      aria-hidden="true"
    >
      {art.dim && <path d={art.dim} fill={color} fillRule="evenodd" opacity={art.dimA} />}
      <path d={art.d} fill={color} fillRule="evenodd" />
    </svg>
  )
}

/** An icon of the menu, 20 units square, placed at (x, y) in its canvas. */
export function Icon({ id, variant = 1, x, y, color = COL.textLight, alpha = 1, size = 20, className = '' }) {
  const name = typeof id === 'number' ? ICON_FILE[id] : id
  if (!name) return null
  return (
    <VectorIcon
      id={`${name}-${variant}`}
      w={size}
      h={size}
      color={color}
      alpha={alpha}
      className={`gtm-icon absolute ${className}`}
      style={{ left: x, top: y, transformOrigin: '50% 50%' }}
    />
  )
}

/** A glyph (chevron, star, d-pad). `flow` puts it in a flex row instead of at (x, y). */
export function Glyph({ name, x, y, w, h, color = COL.white, alpha = 1, flow = false, className = '' }) {
  const art = ART[name]
  if (!art) return null
  const place = flow
    ? { position: 'relative', flex: 'none' }
    : { position: 'absolute', left: x, top: y }
  return (
    <VectorIcon
      id={name}
      w={w ?? art.w / 2}
      h={h ?? art.h / 2}
      color={color}
      alpha={alpha}
      className={className}
      style={place}
    />
  )
}

/**
 * A PlayStation face button, as FaceButton() draws it: a light disc with a dark symbol.
 * `shadow` is for the legend, which sits on the game's picture rather than on the glass.
 */
export function FaceButton({ kind, shadow = false, size = 19 }) {
  const dark = '#16151e'  // Rgb(22, 21, 30)
  return (
    <svg width={size} height={size} viewBox="-10 -10 20 20" className="block overflow-visible" aria-hidden="true">
      {shadow && <circle cx={0.5} cy={1.5} r={9.5} fill={COL.shadow} opacity={0.78} />}
      <circle r={9.5} fill="#f0f0f6" />
      {kind === 'circle' && <circle r={4.6} fill="none" stroke={dark} strokeWidth={2.2} />}
      {kind === 'square' && <rect x={-4.2} y={-4.2} width={8.4} height={8.4} fill="none" stroke={dark} strokeWidth={2.2} />}
      {kind === 'triangle' && (
        <polygon points="0,-5.2 4.8,3.2 -4.8,3.2" fill="none" stroke={dark} strokeWidth={2.2} strokeLinejoin="round" />
      )}
      {kind === 'cross' && <path d="M-5,-5 L5,5 M-5,5 L5,-5" stroke={dark} strokeWidth={2.2} fill="none" />}
    </svg>
  )
}

// The button names of a key row ({R3}, {LS}, {SQUARE}, ...), as DrawKey draws them.
const FACE = { CROSS: 'cross', CIRCLE: 'circle', SQUARE: 'square', TRIANGLE: 'triangle' }
const DPAD = { UP: 'dpad-up', DOWN: 'dpad-down', LEFT: 'dpad-left', RIGHT: 'dpad-right', DPAD: 'dpad' }
const SHOULDER = ['L1', 'R1', 'L2', 'R2']
const STICK = ['L3', 'R3', 'LS', 'RS']

/** One button of a key row. The widths follow KeyW(). */
export function KeyCap({ token }) {
  const cond = { fontFamily: `"${FONT.cond.family}", sans-serif`, fontWeight: FONT.cond.weight, color: '#16151e' }
  if (FACE[token]) {
    return (
      <span className="relative inline-flex align-middle" style={{ width: 20, height: 20 }}>
        <FaceButton kind={FACE[token]} size={20} />
      </span>
    )
  }
  if (DPAD[token]) {
    const wide = token === 'DPAD'
    return (
      <span className="relative inline-flex items-center align-middle" style={{ width: wide ? 36 : 19, height: 19 }}>
        <VectorIcon id={DPAD[token]} w={wide ? 36 : 19} h={wide ? 23 : 19} color="#f0f0f6" />
      </span>
    )
  }
  if (token === 'TOUCH') {
    return (
      <span className="inline-flex align-middle rounded-[4px]" style={{ width: 34, height: 18, background: '#f0f0f6' }}>
        <span className="m-[2px] flex-1 rounded-[3px]" style={{ background: '#16151e' }} />
      </span>
    )
  }
  if (STICK.includes(token)) {
    return (
      <span
        className="inline-flex items-center justify-center align-middle rounded-full"
        style={{ width: 23, height: 23, background: '#f0f0f6', fontSize: 13, lineHeight: 1, ...cond }}
      >
        {token}
      </span>
    )
  }
  if (SHOULDER.includes(token)) {
    return (
      <span
        className="inline-flex items-center justify-center align-middle rounded-[5px]"
        style={{ width: 26, height: 20, background: '#f0f0f6', fontSize: FONT.cond.size, lineHeight: 1, ...cond }}
      >
        {token}
      </span>
    )
  }
  return <span>{token}</span>
}
