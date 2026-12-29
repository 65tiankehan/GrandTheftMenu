import { useLocale } from '../Locale.jsx'
import Wildlife from './Wildlife.jsx'
import Ufo from './Ufo.jsx'
import Zombie from './Zombie.jsx'
import { Patrol } from './Spotlights.jsx'
import HeroPowers from './HeroPowers.jsx'
import { trParts } from '../../menu/lang.js'
import { useMemo } from 'react'
import { usePlatform } from '../Platform.jsx'
import { OVERVIEW } from '../content/generated.js'
import { DOCS } from '../content/links.js'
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
  'Vice Extras': 'The extras of the menu: player, **wanted level & police**, weapons, vehicles with their own spawner, world & weather',
  'Info & Display': 'Language (**English, German & Chinese**), your own menu buttons, display mode, FPS counter and live game info',
}

// The layout of the grid: which cards are big.
const SIZE = {
  Vehicles: 'is-xl',
  'Model Changer': 'is-wide',
  Weapons: 'is-tall',
  World: 'is-wide-sm',
}
const ORDER = ['Vehicles', 'Model Changer', 'Spawn Model', 'Weapons', 'Player', 'World', 'Missions', 'Patches', 'Bodyguards', 'Money', 'Vice Extras', 'Info & Display']

function useCategories() {
  const { pc, categories, catalogs, vehicles } = usePlatform()
  return useMemo(() => {
    const summaries = pc ? {
      Vehicles: `Spawn **${vehicles} vehicles** with preview cards. Repair or tune your ride and try the experimental handling editor.`,
      Missions: 'Experimental mission replay. Back up your save before trying it.',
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
  const glow = usePointerGlow({ tilt: cat.name === 'Vehicles' ? 2 : 4 })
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
          {examples.map((e) => <li key={e}>{language === 'de' ? trParts('de', e) : e}</li>)}
          {cat.examples.length > examples.length && (
            <li className="is-more">+{cat.examples.length - examples.length} {tx("more")}</li>
          )}
        </ul>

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
        <img key={img} src={`${import.meta.env.BASE_URL}ui/vehicle-highlights/${img}`} alt="" loading="lazy" draggable={false} style={{ '--i': i }} />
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
      intro={tx("Some features are still in development.")}
      aside={(
        <a href={pc ? DOCS.pc : DOCS.features} target="_blank" rel="noreferrer noopener" className="btn btn-ghost btn-sm">
          {pc ? tx("PC (XBOX) features & limits") : tx("Full feature list")}
          <SiteIcon name="external" size={16} />
        </a>
      )}
    >
      <HeroPowers />
      <Patrol />
      <Wildlife />
      <Ufo />
      <Zombie />
      <div className="feat-grid">
        {cats.map((cat, i) => <CategoryCard key={cat.name} cat={cat} index={i} />)}
      </div>

      <FeatureExplorer key={label} />
    </Section>
  )
}
