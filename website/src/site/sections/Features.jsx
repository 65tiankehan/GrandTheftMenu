import { useLocale } from '../Locale.jsx'
// Platform-specific category cards, live previews and searchable catalogs.
import { trParts } from '../../menu/lang.js'
import { useMemo } from 'react'
import { usePlatform } from '../Platform.jsx'
import { OVERVIEW } from '../content/generated.js'
import { DOCS } from '../content/links.js'
import { useLiveMenu } from '../live/LiveMenu.jsx'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Md from '../ui/Md.jsx'
import MenuIcon from '../ui/MenuIcon.jsx'
import usePointerGlow from '../ui/usePointerGlow.js'
import { SiteIcon } from '../ui/icons.jsx'
import FeatureExplorer from './FeatureExplorer.jsx'
import './features.css'

// Two categories have no line in the README's overview; these say the same thing in its voice.
const EXTRA_SUMMARY = {
  'Vice Extras': 'The extras of the Vice Mod Menu base: player, **wanted level & police**, weapons, vehicles with their own spawner, world & weather',
  'Info & Display': 'Language (**English & German**), your own menu buttons, display mode, FPS counter and live game info',
}

// The layout of the grid: which cards are big.
const SIZE = {
  Vehicles: 'is-xl',
  'Model Changer': 'is-wide',
  Weapons: 'is-tall',
  World: 'is-wide-sm',
}
const ORDER = ['Vehicles', 'Model Changer', 'Weapons', 'Player', 'World', 'Missions', 'Patches', 'Bodyguards', 'Money', 'Vice Extras', 'Info & Display']

function useCategories() {
  const { pc, categories, catalogs, vehicles } = usePlatform()
  return useMemo(() => {
    const summaries = pc ? {
      Vehicles: `Spawn **${vehicles} vehicles** with preview cards. Repair or tune your ride and try the experimental handling editor.`,
      Missions: 'Experimental mission replay. Back up your save before trying it.',
      Money: 'Top up your bank balance or cash. Characters without a wallet receive deposits in the bank.',
    } : {}
    const byName = Object.fromEntries(categories.map((c) => [c.name, c]))
    return ORDER.filter((n) => byName[n]).map((name) => {
      const cat = byName[name]
      const overview = OVERVIEW.find((o) => o.name === name)
      const catalogItems = catalogs.filter((c) => c.path === name || c.path.startsWith(`${name} /`))
        .reduce((n, c) => n + c.count, 0)
      const rows = cat.pages.flatMap((p) => p.rows)
      const examples = rows
        .filter((r) => r.type !== 'submenu' && r.type !== 'info' && !/^(FPS|Title|Ped|Veh|Script)/.test(r.name))
        .map((r) => r.name.replace(/\s*\(exp\)$/, ''))
      return {
        name,
        summary: name === 'Model Changer'
          ? "Switch between **1,071 characters and animals**, adjust camera distance or try police work with backup officers."
          : summaries[name] || overview?.text || EXTRA_SUMMARY[name] || '',
        rows: cat.count,
        total: cat.count + catalogItems,
        examples: [...new Set(examples)],
      }
    })
  }, [pc, categories, catalogs, vehicles])
}

function CategoryCard({ cat, index }) {
  const { tx, language, formatNumber } = useLocale()
  const { pc } = usePlatform()
  const glow = usePointerGlow({ tilt: cat.name === 'Vehicles' ? 2 : 4 })
  const { openCategory } = useLiveMenu()
  const big = SIZE[cat.name] === 'is-xl' || SIZE[cat.name] === 'is-wide'
  const examples = cat.examples.slice(0, big ? 7 : 3)

  return (
    <Reveal index={index} stagger={55} from="scale" className={`feat-cell ${SIZE[cat.name] || ''}`}>
      <article ref={glow} className="feat-card glass-card has-rim is-interactive">
        <div className="feat-card-top">
          <span className="feat-icon">
            <MenuIcon category={cat.name} size={big ? 34 : 26} color="#fff" />
          </span>
          <span className="feat-count">
            <b>{formatNumber(cat.total)}</b> {cat.total === 1 ? tx("entry") : tx("entries")}
          </span>
        </div>

        <h3 className="feat-name">{tx(cat.name)}</h3>
        <p className="feat-summary"><Md>{tx(cat.summary)}</Md></p>

        <ul className="feat-examples">
          {examples.map((e) => <li key={e}>{!pc && language === 'de' ? trParts('de', e) : e}</li>)}
          {cat.examples.length > examples.length && (
            <li className="is-more">+{cat.examples.length - examples.length} {tx("more")}</li>
          )}
        </ul>

        <button type="button" className="feat-try" onClick={() => openCategory(cat.name)}>
          <span className="feat-try-dot" />
          {tx("Try it live")}
          <SiteIcon name="arrowUpRight" size={15} stroke={2.3} className="feat-try-arrow" />
        </button>

        {cat.name === 'Vehicles' && <VehicleStrip />}
        <span className="feat-card-glow" aria-hidden="true" />
      </article>
    </Reveal>
  )
}

// A few renders behind the vehicles card, sliding past.
const STRIP = ['italirsx.webp', 'airbus.webp', 'akane.webp', 'airgator.webp', '216cstreamer.webp']
function VehicleStrip() {
  return (
    <div className="feat-strip" aria-hidden="true">
      {STRIP.map((img, i) => (
        <img key={img} src={`${import.meta.env.BASE_URL}ui/vehicles/${img}`} alt="" loading="lazy" draggable={false} style={{ '--i': i }} />
      ))}
    </div>
  )
}

export default function Features() {
  const { tx } = useLocale()
  const { pc, label } = usePlatform()
  const cats = useCategories()
  return (
    <Section
      id="features"
      eyebrow={tx("Features")}
      title={tx('Explore the menu') + ' · ' + label}
      intro={pc ? tx("Try eight categories, including changes in development. Patches, Vice Extras, Info & Display and ViceTuner are exclusive to PS5.") : tx("Explore all 11 categories. Open a card to try the latest menu changes in your browser. The preview includes features in development.")}
      aside={(
        <a href={pc ? DOCS.pc : DOCS.features} target="_blank" rel="noreferrer noopener" className="btn btn-ghost btn-sm">
          {pc ? tx("PC (XBOX) features & limits") : tx("Full feature list")}
          <SiteIcon name="external" size={16} />
        </a>
      )}
    >
      <div className="feat-grid">
        {cats.map((cat, i) => <CategoryCard key={cat.name} cat={cat} index={i} />)}
      </div>

      <FeatureExplorer key={label} />
    </Section>
  )
}
