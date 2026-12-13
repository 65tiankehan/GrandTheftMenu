import { useLocale } from '../Locale.jsx'
// Search over every entry of the feature list: the rows of all pages (with their explanation,
// choices and ranges) and the catalogs (vehicles, weapons, characters, missions, effects).
// Results look like the menu's own rows.
import { useDeferredValue, useMemo, useState } from 'react'
import { usePlatform } from '../Platform.jsx'
import { useLiveMenu } from '../live/LiveMenu.jsx'
import { ICON_FILE } from '../../menu/iconEnum.js'
import { iconFor } from '../../menu/iconRules.js'
import MenuIcon from '../ui/MenuIcon.jsx'
import Md from '../ui/Md.jsx'
import Reveal from '../ui/Reveal.jsx'
import { SiteIcon } from '../ui/icons.jsx'

const TYPES = [
  { id: 'all', label: 'All types' },
  { id: 'toggle', label: 'Toggles' },
  { id: 'action', label: 'Actions' },
  { id: 'choice', label: 'Choices' },
  { id: 'value', label: 'Sliders' },
  { id: 'submenu', label: 'Submenus' },
]
const TYPE_LABEL = { toggle: 'Toggle', action: 'Action', choice: 'Choice', value: 'Slider', submenu: 'Submenu', info: 'Info' }
const SUGGESTIONS = ['god mode', 'railgun', 'weather', 'bird', 'police', 'first person', 'helicopter', 'teleport']
const PAGE = 14

// Every row, flattened once, with the text the search looks through.
const flatten = categories => categories.flatMap((cat) => cat.pages.flatMap((page) => page.rows.map((row, i) => ({
  ...row,
  key: `${page.path}/${row.name}/${i}`,
  cat: cat.name,
  path: page.path,
  hay: `${row.name} ${row.desc} ${(row.options || []).join(' ')} ${page.path}`.toLowerCase(),
}))))


const plain = (md) => md.replace(/\*\*|`|\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')

function Highlight({ text, terms }) {
  if (!terms.length) return text
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
  return String(text).split(re).map((part, i) => (i % 2 ? <mark key={i} className="fx-mark">{part}</mark> : part))
}

function ResultRow({ row, terms, onOpen }) {
  const { tx } = useLocale()
  const icon = ICON_FILE[iconFor(row.original)] || ICON_FILE[iconFor(row.cat)]
  const opts = row.options || []
  return (
    <li className={`fx-row is-${row.type}`}>
      <span className="fx-row-icon">{icon && <MenuIcon name={icon} size={20} color="#f2f1f7" />}</span>
      <div className="fx-row-main">
        <div className="fx-row-head">
          <span className="fx-row-name"><Highlight text={row.name} terms={terms} /></span>
          <span className={`fx-type is-${row.type}`}>{tx(TYPE_LABEL[row.type])}</span>
        </div>
        {row.desc && (
          <p className="fx-row-desc">
            {terms.length ? <Highlight text={plain(row.desc)} terms={terms} /> : <Md>{row.desc}</Md>}
          </p>
        )}
        {(opts.length > 0 || row.range) && (
          <div className="fx-row-opts">
            {row.range && <span className="fx-opt is-range">{tx("Range")} {row.range}</span>}
            {opts.slice(0, 6).map((o) => <span key={o} className="fx-opt"><Highlight text={o} terms={terms} /></span>)}
            {opts.length > 6 && <span className="fx-opt is-more">+{opts.length - 6}</span>}
          </div>
        )}
      </div>
      <button type="button" className="fx-row-path" onClick={() => onOpen(row.cat)} title={tx('Open in the live menu') + ' · ' + tx(row.cat)}>
        {row.path.split(' / ').map((p, i, a) => (
          <span key={i}>{tx(p)}{i < a.length - 1 && <SiteIcon name="chevronRight" size={12} />}</span>
        ))}
        <SiteIcon name="arrowUpRight" size={14} className="fx-row-path-go" />
      </button>
    </li>
  )
}

export default function FeatureExplorer() {
  const { tx, language, formatNumber } = useLocale()
  const { categories, catalogs, pc } = usePlatform()
  const names = useMemo(() => categories.map(c => c.name), [categories])
  const index = useMemo(() => flatten(categories).map(row => {
    // Match the in-game wording, and keep original names searchable in every locale.
    const display = language === 'de' ? row.de : null
    const hay = [row.hay, tx(row.cat), display?.name, display?.desc, ...(display?.options || [])].join(' ').toLowerCase()
    return { ...row, ...display, original: row.name, hay }
  }), [categories, tx, language])
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('all')
  const [type, setType] = useState('all')
  const [limit, setLimit] = useState(PAGE)
  const { openCategory } = useLiveMenu()
  const deferred = useDeferredValue(query)
  const terms = useMemo(() => deferred.toLowerCase().split(/\s+/).filter(Boolean), [deferred])

  const rows = useMemo(() => index.filter((r) => (cat === 'all' || r.cat === cat)
    && (type === 'all' || r.type === type)
    && terms.every((t) => r.hay.includes(t))), [cat, type, terms, index])

  // Catalog matches only while searching: the names of vehicles, weapons, characters, missions.
  const catalogHits = useMemo(() => {
    if (!terms.length || type !== 'all') return []
    return catalogs
      .filter((c) => cat === 'all' || c.path === cat || c.path.startsWith(`${cat} /`))
      .map((c) => ({ ...c, hits: c.items.filter((it) => terms.every((t) => `${it} ${c.path}`.toLowerCase().includes(t))) }))
      .filter((c) => c.hits.length)
  }, [terms, cat, type, catalogs])
  const catalogCount = catalogHits.reduce((n, c) => n + c.hits.length, 0)

  const reset = (fn) => (value) => {
    fn(value)
    setLimit(PAGE)
  }
  const setQ = reset(setQuery)
  const setC = reset(setCat)
  const setT = reset(setType)

  return (
    <div className="fx">
      <Reveal className="fx-head">
        <div>
          <h3 className="fx-title">{tx("Search the menu")}</h3>
          <p className="fx-sub">
            {tx("Browse")} {names.length} {tx("categories or search by vehicle, character or mission name.")}
          </p>
        </div>
        <label className="fx-search">
          <SiteIcon name="search" size={20} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQ(e.target.value)}
            placeholder={tx("Try “god mode”, “rain” or “helicopter”")}
            aria-label={tx("Search the menu's features")}
            autoComplete="off"
            spellCheck={false}
          />
          {query && (
            <button type="button" className="fx-clear" onClick={() => setQ('')} aria-label={tx("Clear the search")}>
              <SiteIcon name="x" size={16} />
            </button>
          )}
        </label>
      </Reveal>

      <Reveal delay={80} className="fx-filters">
        <div className="fx-chips" role="group" aria-label={tx("Category")}>
          <button type="button" className={`fx-chip ${cat === 'all' ? 'is-on' : ''}`} aria-pressed={cat === 'all'} onClick={() => setC('all')}>
            {tx("All")}
          </button>
          {names.map((n) => (
            <button key={n} type="button" className={`fx-chip ${cat === n ? 'is-on' : ''}`} aria-pressed={cat === n} onClick={() => setC(n)}>
              <MenuIcon category={n} size={15} />
              {tx(n)}
            </button>
          ))}
        </div>
        <div className="fx-types" role="group" aria-label={tx("Type")}>
          {TYPES.map((t) => (
            <button key={t.id} type="button" className={`fx-type-btn ${type === t.id ? 'is-on' : ''}`} aria-pressed={type === t.id} onClick={() => setT(t.id)}>
              {tx(t.label)}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="fx-status" aria-live="polite">
        <span><b>{formatNumber(rows.length)}</b> {rows.length === 1 ? tx("feature") : tx("features")}</span>
        {catalogCount > 0 && <span> · <b>{formatNumber(catalogCount)}</b> {tx("catalog")} {catalogCount === 1 ? tx("match") : tx("matches")}</span>}
        {!terms.length && (
          <span className="fx-suggest">
            {tx("Popular:")}
            {SUGGESTIONS.filter(s => !pc || s !== 'first person').map((s) => <button key={s} type="button" onClick={() => setQ(s)}>{s}</button>)}
          </span>
        )}
      </div>

      {rows.length > 0 && (
        <ul className="fx-list">
          {rows.slice(0, limit).map((r) => <ResultRow key={r.key} row={r} terms={terms} onOpen={openCategory} />)}
        </ul>
      )}
      {rows.length > limit && (
        <div className="fx-more">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setLimit((l) => l + PAGE * 2)}>
            {tx("Show more")}
            <span className="fx-more-count">{formatNumber(rows.length - limit)} {tx("left")}</span>
            <SiteIcon name="chevronDown" size={16} />
          </button>
        </div>
      )}

      {catalogHits.length > 0 && (
        <div className="fx-catalogs">
          <h4>{tx("In the catalogs")}</h4>
          <div className="fx-catalog-grid">
            {catalogHits.slice(0, 9).map((c) => (
              <div key={c.path} className="fx-catalog">
                <div className="fx-catalog-head">
                  <MenuIcon category={c.path.split(' / ')[0]} size={16} />
                  <span>{c.path.split(' / ').map(tx).join(' / ')}</span>
                  <b>{c.hits.length}</b>
                </div>
                <div className="fx-catalog-items">
                  {c.hits.slice(0, 14).map((it, i) => <span key={i}><Highlight text={it} terms={terms} /></span>)}
                  {c.hits.length > 14 && <span className="is-more">+{c.hits.length - 14}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {rows.length === 0 && catalogHits.length === 0 && (
        <div className="fx-empty">
          <SiteIcon name="search" size={28} />
          <p>{tx("Nothing found for “")}{deferred}”.</p>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setQ(''); setC('all'); setT('all') }}>
            {tx("Reset the search")}
          </button>
        </div>
      )}
    </div>
  )
}
