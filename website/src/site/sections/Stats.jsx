// The live numbers of the project: stars, downloads, the last update and the visitors of this
// page. Every value comes from GitHub or the visitor badge; a dash stays while it loads or fails.
import { useLocale } from '../Locale.jsx'
import useSiteStats from '../lib/useSiteStats.js'
import Reveal from '../ui/Reveal.jsx'
import CountUp from '../ui/CountUp.jsx'
import { SiteIcon } from '../ui/icons.jsx'
import './stats.css'

const CARDS = [
  { key: 'visitors', icon: 'eye', label: 'Visitors of this website', note: 'All time' },
  { key: 'downloads', icon: 'download', label: 'Downloads', note: 'Across all releases' },
  { key: 'stars', icon: 'star', label: 'GitHub Stars', note: 'On the public repository' },
  { key: 'daysSinceUpdate', icon: 'clock', label: 'Days since last update', note: 'Latest release' },
]

export default function Stats() {
  const { tx, formatNumber } = useLocale()
  const stats = useSiteStats()
  return (
    <section id="stats" className="site-section stats" aria-labelledby="stats-title">
      <div className="site-container">
        <Reveal className="stats-head">
          <h2 id="stats-title" className="site-eyebrow">{tx('By the numbers')}</h2>
          <span className="stats-live"><span className="dot-live" />{tx('Live from GitHub')}</span>
        </Reveal>
        <div className="stats-grid">
          {CARDS.map((card, index) => {
            const value = stats[card.key]
            return (
              <Reveal key={card.key} index={index} stagger={90} from="scale" className="stats-cell">
                <article className="stats-card glass-card has-rim">
                  <span className="stats-icon"><SiteIcon name={card.icon} size={20} stroke={2.1} /></span>
                  <p className="stats-label">{tx(card.label)}</p>
                  <p className={`stats-value ${value == null ? 'is-pending' : ''}`}>
                    {value == null ? '—' : <CountUp to={value} format={formatNumber} />}
                  </p>
                  <p className="stats-note">
                    {card.key === 'daysSinceUpdate' && stats.latestTag ? stats.latestTag : tx(card.note)}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
