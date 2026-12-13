import { useLocale } from '../Locale.jsx'
// Every version, newest first, as a timeline whose line lights up while it scrolls by. Filter by
// what changed; older versions fold away.
import { useEffect, useMemo, useRef, useState } from 'react'
import { CHANGELOG, KNOWN_ISSUES } from '../content/generated.js'
import { DOCS, RELEASES_URL } from '../content/links.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Md from '../ui/Md.jsx'
import { SiteIcon } from '../ui/icons.jsx'
import './changelog.css'

const KINDS = [
  { id: 'all', label: 'All' },
  { id: 'new', label: 'New', icon: 'sparkles' },
  { id: 'changed', label: 'Changed', icon: 'wrench' },
  { id: 'fixed', label: 'Fixed', icon: 'bug' },
]
const KIND = Object.fromEntries(KINDS.map((k) => [k.id, k]))
const OPEN_FIRST = 2

function useTimelineLight() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = Math.max(0, Math.min(1, (window.innerHeight * 0.55 - r.top) / r.height))
      el.style.setProperty('--line', p.toFixed(4))
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    const ro = new ResizeObserver(on)
    ro.observe(el)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])
  return ref
}

function Version({ v, index, filter, open, onToggle }) {
  const { tx, formatDate } = useLocale()
  const groups = v.groups
    .map((g) => ({ ...g, items: g.items.filter((it) => filter === 'all' || it.kind === filter) }))
    .filter((g) => g.items.length)
  const counts = v.groups.flatMap((g) => g.items).reduce((c, it) => ({ ...c, [it.kind]: (c[it.kind] || 0) + 1 }), {})
  const latest = index === 0

  return (
    <Reveal as="li" from="right" className={`cl-version ${open ? 'is-open' : ''} ${latest ? 'is-latest' : ''}`}>
      <span className="cl-node" aria-hidden="true" />
      <div className="cl-card glass-card">
        <button type="button" className="cl-head" aria-expanded={open} onClick={onToggle}>
          <span className="cl-tag">{v.version}</span>
          {latest && <span className="chip">{tx("Latest")}</span>}
          <span className="cl-date">{formatDate(v.date)}</span>
          <span className="cl-title">{v.title}</span>
          <span className="cl-counts">
            {['new', 'changed', 'fixed'].filter((k) => counts[k]).map((k) => (
              <span key={k} className={`cl-count is-${k}`} title={`${counts[k]} ${tx(KIND[k].label).toLowerCase()}`}>
                <SiteIcon name={KIND[k].icon} size={13} stroke={2.2} />{counts[k]}
              </span>
            ))}
          </span>
          <SiteIcon name="chevronDown" size={20} className="cl-chevron" />
        </button>
        <div className="cl-body">
          <div>
            {groups.length === 0 && <p className="cl-none">{tx("Nothing of this kind in")} {v.version}.</p>}
            {groups.map((g, gi) => (
              <div key={gi} className="cl-group">
                {g.title && g.title !== v.title && <h4>{g.title}</h4>}
                <ul>
                  {g.items.map((it, i) => (
                    <li key={i} className={`cl-item is-${it.kind}`} style={{ '--i': i }}>
                      <span className={`cl-badge is-${it.kind}`}>
                        <SiteIcon name={KIND[it.kind]?.icon || 'info'} size={13} stroke={2.3} />
                        {tx(KIND[it.kind]?.label) || tx("Note")}
                      </span>
                      <span className="cl-text"><Md>{it.text}</Md></span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function Changelog() {
  const { tx, formatDate } = useLocale()
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(() => new Set(CHANGELOG.slice(0, OPEN_FIRST).map((v) => v.version)))
  const line = useTimelineLight()

  const totals = useMemo(() => {
    const t = { all: 0, new: 0, changed: 0, fixed: 0 }
    CHANGELOG.forEach((v) => v.groups.forEach((g) => g.items.forEach((it) => {
      t.all += 1
      if (t[it.kind] !== undefined) t[it.kind] += 1
    })))
    return t
  }, [])

  const toggle = (version) => setOpen((s) => {
    const n = new Set(s)
    if (n.has(version)) n.delete(version)
    else n.add(version)
    return n
  })
  const allOpen = open.size === CHANGELOG.length

  return (
    <Section
      id="changelog"
      eyebrow={tx("Changelog")}
      title={tx("What changed, version by version")}
      intro={`${CHANGELOG.length} ${tx('releases since')} ${formatDate(CHANGELOG[CHANGELOG.length - 1]?.date)}`}
      aside={(
        <a href={DOCS.changelog} target="_blank" rel="noreferrer noopener" className="btn btn-ghost btn-sm">
          CHANGELOG.md <SiteIcon name="external" size={16} />
        </a>
      )}
    >
      <Reveal className="cl-toolbar">
        <div className="cl-filters" role="group" aria-label={tx("Show changes of kind")}>
          {KINDS.map((k) => (
            <button key={k.id} type="button" className={`cl-filter is-${k.id} ${filter === k.id ? 'is-on' : ''}`}
              aria-pressed={filter === k.id} onClick={() => setFilter(k.id)}>
              {k.icon && <SiteIcon name={k.icon} size={15} stroke={2.2} />}
              {tx(k.label)}
              <b>{totals[k.id]}</b>
            </button>
          ))}
        </div>
        <button type="button" className="cl-expand" onClick={() => setOpen(allOpen
          ? new Set(CHANGELOG.slice(0, 1).map((v) => v.version))
          : new Set(CHANGELOG.map((v) => v.version)))}>
          {allOpen ? tx("Collapse older") : tx("Expand all")}
        </button>
      </Reveal>

      <div className="cl-layout">
        <ol ref={line} className="cl-timeline">
          {CHANGELOG.map((v, i) => (
            <Version key={v.version} v={v} index={i} filter={filter} open={open.has(v.version)} onToggle={() => toggle(v.version)} />
          ))}
        </ol>

        <aside className="cl-side">
          <Reveal className="cl-known">
            <div className="cl-known-head">
              <SiteIcon name="warning" size={20} />
              <h3>{tx("Known issues")}</h3>
            </div>
            <ul>
              {KNOWN_ISSUES.map((k) => <li key={k}><Md>{tx(k)}</Md></li>)}
            </ul>
          </Reveal>
          <Reveal delay={100} className="cl-legend glass-card">
            <h3>{tx("Every release on GitHub")}</h3>
            <p>{tx("Browse release notes and files for PC (XBOX) and PS5.")}</p>
            <a href={RELEASES_URL} target="_blank" rel="noreferrer noopener" className="btn btn-primary btn-sm">
              <SiteIcon name="tag" size={16} /> {tx("All releases")}
            </a>
          </Reveal>
        </aside>
      </div>
    </Section>
  )
}
