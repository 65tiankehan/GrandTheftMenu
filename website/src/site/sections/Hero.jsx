import { useLocale } from '../Locale.jsx'
import { MenuDockSlot, useLiveMenu } from '../live/LiveMenu.jsx'
import { PlatformSwitch, usePlatform } from '../Platform.jsx'
import useReleases from '../lib/useReleases.js'
import { STATS } from '../content/generated.js'
import { GAME_LABEL, PC, LATEST_URL } from '../content/links.js'
import { releasePage } from '../lib/releaseUrl.js'
import { SiteIcon } from '../ui/icons.jsx'
import './hero.css'

function LiveHint() {
  const { tx } = useLocale()
  const { mode, active, state, compact, core } = useLiveMenu()
  const touch = window.matchMedia('(pointer: coarse)').matches
  const vehicle = core.model.preview
  if (mode === 'docked' && compact && vehicle && state.open) {
    return (
      <div className="hero-vehicle" aria-live="polite">
        {vehicle.img && <img src={`${import.meta.env.BASE_URL}ui/${vehicle.folder || 'vehicles'}/${vehicle.img}`} alt="" />}
        <div><b>{vehicle.title}</b><small>{vehicle.sub}</small></div>
        <strong>{vehicle.line}</strong>
      </div>
    )
  }
  return (
    <p className="hero-live-hint">
      {mode === 'docked' && <>
        <SiteIcon name={active ? 'keyboard' : 'sparkles'} size={17} />
        {active ? (
          <span>
            {tx("Use")} {['↑', '↓', 'Enter', 'Esc', 'Q', 'E'].map(k => <kbd key={k} className="kbd">{k}</kbd>)}
          </span>
        ) : touch ? (tx("Tap a category to try the menu.")) : (tx("Click to try the menu or drag it out to undock."))}
      </>}
    </p>
  )
}

export default function Hero() {
  const { tx, formatNumber } = useLocale()
  const { latest } = useReleases()
  const { pc, label, vehicles, categories } = usePlatform()
  const stats = [
    [categories.length, 'Categories'], [vehicles, 'Vehicles'], [STATS.weapons, 'Weapons'],
    [STATS['characters & animals'], 'Characters & animals'], [STATS.missions, 'Story missions'], [STATS['visual effects'], 'Visual effects'],
  ]
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <a href={releasePage(latest?.url) || LATEST_URL} target="_blank" rel="noreferrer noopener">
              <span className="dot-live" />{latest?.tag || tx("Releases")} <SiteIcon name="arrowUpRight" size={14} />
            </a>
            <span>GTA VI</span> {tx("Story mode only")}
          </div>

          <h1 id="hero-title" className="hero-title">Grand Theft <span>Menu</span></h1>
          <p className="hero-tagline">{tx("The GTA VI mod menu for PC (XBOX) and PS5.")}</p>
          <p className="hero-sub">{tx("Spawn vehicles, fly as a bird or change the weather. Explore Leonida with your own rules in single player.")}</p>

          <PlatformSwitch />
          <p className="hero-build" aria-live="polite">
            {pc ? <>{tx("Xbox Series build")} {PC.version} · {PC.runners}</> : <>GTA VI {GAME_LABEL} {tx("· Jailbroken PS5 or PS5 Pro")}</>}
          </p>
          <div className="hero-ctas">
            <a href="#download" className="btn btn-primary">
              <SiteIcon name="download" size={19} stroke={2.3} />
              {tx("Download Remote Loader")}
            </a>
            <a href="#download" className="btn btn-ghost">
              {tx("Download for")} {label}
            </a>
            <a href="#features" className="btn btn-ghost">
              {tx("Explore features")} <SiteIcon name="arrowRight" size={18} className="btn-arrow" />
            </a>
          </div>
        </div>

        <div className="hero-menu">
          <MenuDockSlot />
          <LiveHint />
        </div>
      </div>
      <div className="hero-stats-wrap">
        <ul className="hero-stats">
          {stats.map(([value, name]) => (
            <li key={name}>
              <b>{formatNumber(value)}</b>
              <span>{tx(name)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
