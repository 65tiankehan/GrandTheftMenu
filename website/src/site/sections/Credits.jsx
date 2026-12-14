import { useId, useState } from 'react'
import { useLocale } from '../Locale.jsx'
// The people and projects GrandTheftMenu stands on, from CREDITS.md.
import { CREDITS } from '../content/generated.js'
import { DOCS, ISSUES_URL } from '../content/links.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Md from '../ui/Md.jsx'
import usePointerGlow from '../ui/usePointerGlow.js'
import { GitHubMark, SiteIcon } from '../ui/icons.jsx'
import './credits.css'

const firstLink = (md) => md.match(/\]\((https?:[^)\s]+)\)/)?.[1]
const unlink = (md) => md.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
const boldPart = (md) => md.match(/\*\*(.+?)\*\*/)?.[1]
const plainName = (md) => unlink(boldPart(md) || md).replace(/\*\*/g, '').trim()
const extra = (md) => (boldPart(md) ? md.replace(/\*\*(.+?)\*\*/, '') : '').trim()
// Two letters for the badge: the capitals of the name (ViceTuner -> VT, LeonidaLoader -> LL).
const monogram = (name) => ((name.match(/[A-Z]/g) || [name[0]]).slice(0, 2).join(''))
const licenseOf = (md) => md.match(/License:\s*([^.;)]+?)(?:\.|$)/)?.[1]?.trim()
const withoutLicense = (md) => md.replace(/\s*License:\s*[^.;)]+\.?\s*$/, '').trim()

function FoundationCard({ row, index }) {
  const { tx } = useLocale()
  const glow = usePointerGlow({ tilt: 3 })
  const [project, by, use] = row
  const url = firstLink(project)
  const license = licenseOf(use)
  const sub = extra(project)
  return (
    <Reveal index={index} stagger={80} from="scale" className="cr-cell">
      <article ref={glow} className="cr-card glass-card has-rim is-interactive">
        <div className="cr-card-top">
          <span className="cr-mono" aria-hidden="true">{monogram(plainName(project))}</span>
          <div>
            <h3>{url ? <a href={url} target="_blank" rel="noreferrer noopener">{plainName(project)}</a> : plainName(project)}</h3>
            {sub && <p className="cr-sub">{sub.replace(/^\(|\)$/g, '')}</p>}
          </div>
        </div>
        <p className="cr-by">{tx("by")} <Md>{by}</Md></p>
        <p className="cr-use"><Md>{withoutLicense(use)}</Md></p>
        <div className="cr-card-foot">
          {license && <span className="chip chip-muted">{license}</span>}
          {url && (
            <a href={url} target="_blank" rel="noreferrer noopener" className="cr-visit">
              {/github\.com/.test(url) ? <GitHubMark size={16} /> : <SiteIcon name="external" size={15} />}
              {tx("Visit")}
            </a>
          )}
        </div>
      </article>
    </Reveal>
  )
}

function CompactGroup({ group, delay }) {
  const { tx } = useLocale()
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <Reveal delay={delay} className={`cr-compact glass-card ${group.columns.length > 2 ? 'cr-full' : ''} ${open ? 'is-open' : ''}`}>
      <button type="button" className="cr-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <h3>{tx(group.title)}</h3>
        <SiteIcon name="chevronDown" size={20} />
      </button>
      <div id={id} className="cr-fold" data-open={open} inert={!open}>
        <div>
          <ul>
            {group.rows.map((row, i) => (
              <li key={i}>
                <span className="cr-compact-name"><Md>{row[0]}</Md></span>
                {row.slice(1).map((text, index) => (
                  <span className="cr-compact-use" key={index}><Md>{text}</Md></span>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  )
}

export default function Credits() {
  const { tx } = useLocale()
  const [foundation, ...rest] = CREDITS
  const tables = rest.filter((g) => g.rows)
  const also = rest.find((g) => g.list)

  return (
    <Section
      id="credits"
      eyebrow={tx("Credits")}
      title={tx("Built on the shoulders of the scene")}
      intro={tx("GrandTheftMenu would not exist without these projects and the people behind them. Thank you!")}
      aside={(
        <a href={DOCS.credits} target="_blank" rel="noreferrer noopener" className="btn btn-ghost btn-sm">
          CREDITS.md <SiteIcon name="external" size={16} />
        </a>
      )}
    >
      {foundation?.rows && (
        <>
          <Reveal><h3 className="cr-heading">{tx(foundation.title)}</h3></Reveal>
          <div className="cr-grid">
            {foundation.rows.map((row, i) => <FoundationCard key={i} row={row} index={i} />)}
          </div>
        </>
      )}

      <div className="cr-lower">
        {tables.map((g, i) => <CompactGroup key={g.title} group={g} delay={i * 100} />)}
      </div>

      <Reveal className="cr-foot">
        {also && (
          <p className="cr-also">
            <b>{tx(also.title)}:</b>{' '}
            {also.list.map((item, i) => (
              <span key={i}>{i > 0 && ' · '}<Md>{item}</Md></span>
            ))}
          </p>
        )}
        <p className="cr-issue">
          <SiteIcon name="heart" size={18} />
          <span>
            {tx("Worked on one of these projects and want to be credited differently, or is something missing?")}{' '}
            <a href={ISSUES_URL} target="_blank" rel="noreferrer noopener" className="site-link">{tx("Open an issue")}</a>.
          </span>
        </p>
      </Reveal>
    </Section>
  )
}
