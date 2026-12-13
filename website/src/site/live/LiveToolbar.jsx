import { useLocale } from '../Locale.jsx'
// The small bar above the live menu's panel: whether the keys belong to the menu, and the buttons
// to undock / dock, resize and minimise it. It sits in the free band between the logo and the
// panel, so it never covers the menu, and it travels with the menu in every mode.
import { useLiveMenu } from './LiveMenu.jsx'
import { SiteIcon } from '../ui/icons.jsx'

function ToolButton({ icon, label, onClick, disabled }) {
  return (
    <button
      type="button"
      className="gtm-tool-btn"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <SiteIcon name={icon} size={16} stroke={2.1} />
    </button>
  )
}

export default function LiveToolbar({ band, left, width }) {
  const { tx } = useLocale()
  const { mode, active, undock, dock, minimize, setScale, scale, minScale, maxScale } = useLiveMenu()
  const floating = mode === 'floating'
  const narrow = width < 245
  const H = 34
  const top = Math.max(-H - 6, band - H - 10)

  const status = active
    ? (tx("Keys active"))
    : (tx("Click to control"))

  return (
    <div className="gtm-toolbar" style={{ left, top, width, height: H }}>
      {floating && (
        <span data-drag className="gtm-tool-grip" title={tx("Drag to move")}>
          <SiteIcon name="grip" size={16} stroke={3} />
        </span>
      )}
      {!(floating && narrow) && <span className={`gtm-live-chip ${active ? 'is-on' : ''}`} title={status}>
        <i />
        <span className="gtm-live-chip-text">{active && !narrow ? status : 'LIVE'}</span>
      </span>}
      <span className="flex-1" />
      {floating && (
        <>
          <ToolButton icon="minus" label={tx("Smaller")} disabled={scale <= minScale + 0.001}
            onClick={() => setScale((s) => s - 0.08)} />
          <ToolButton icon="plus" label={tx("Larger")} disabled={scale >= maxScale - 0.001}
            onClick={() => setScale((s) => s + 0.08)} />
          <ToolButton icon="minimize" label={tx("Minimise")} onClick={minimize} />
          <ToolButton icon="dock" label={tx("Dock back into the page")} onClick={dock} />
        </>
      )}
      {!floating && (
        <button
          type="button"
          className="gtm-tool-pill"
          aria-label={tx("Undock")}
          onClick={() => undock()}
          onPointerDown={(e) => e.stopPropagation()}
          title={tx("Undock the menu and move it freely over the page")}
        >
          <SiteIcon name="undock" size={15} stroke={2.1} />
          {width >= 188 && <span>{tx("Undock")}</span>}
        </button>
      )}
    </div>
  )
}
