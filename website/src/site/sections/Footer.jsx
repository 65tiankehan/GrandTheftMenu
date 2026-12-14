import { useLocale } from '../Locale.jsx'
// The closing call to action and the footer: links, resources and the disclaimer.
import { DOCS, ISSUES_URL, RELEASES_URL, REPO_URL } from '../content/links.js'
import { NAV_LINKS } from './Nav.jsx'
import Reveal from '../ui/Reveal.jsx'
import { GitHubMark, SiteIcon } from '../ui/icons.jsx'
import './footer.css'

const RESOURCES = [
  { label: 'PC (XBOX) guide', href: DOCS.pc },
  { label: 'PS5 guide', href: DOCS.installation },
  { label: 'Full feature list', href: DOCS.features },
  { label: 'Changelog', href: DOCS.changelog },
  { label: 'Releases', href: RELEASES_URL },
  { label: 'Report an issue', href: ISSUES_URL },
]

export default function Footer() {
  const { tx } = useLocale()
  return (
    <footer className="ft">
      <div className="ft-horizon" aria-hidden="true" />
      <div className="site-container">
        <Reveal className="ft-cta">
          <h2 className="site-title">{tx("Ready to take over")} <span className="text-gradient">Leonida?</span></h2>
          <div className="ft-cta-btns">
            <a href="#download" className="btn btn-primary"><SiteIcon name="download" size={19} stroke={2.3} /> {tx("Download")}</a>
            <a href={REPO_URL} target="_blank" rel="noreferrer noopener" className="btn btn-ghost"><GitHubMark size={18} /> GitHub</a>
          </div>
        </Reveal>

        <div className="ft-cols">
          <div className="ft-brand">
            <img src={`${import.meta.env.BASE_URL}ui/logo-v2.webp`} alt="GrandTheftMenu" width={150} height={150} />
            <p>{tx("The mod menu for GTA VI on PC (XBOX) and PS5 – story mode only.")}</p>
          </div>
          <nav aria-label={tx("Sections")}>
            <h3>{tx("Site")}</h3>
            <ul>{NAV_LINKS.map((l) => <li key={l.id}><a href={`#${l.id}`}>{tx(l.label)}</a></li>)}</ul>
          </nav>
          <nav aria-label={tx("Resources")}>
            <h3>{tx("Resources")}</h3>
            <ul>{RESOURCES.map((r) => <li key={r.label}><a href={r.href} target="_blank" rel="noreferrer noopener">{tx(r.label)}</a></li>)}</ul>
          </nav>
        </div>

        <div className="ft-legal">
          <p>
            {tx("GrandTheftMenu is an unofficial fan project and is not affiliated with Rockstar Games, Take-Two Interactive, Microsoft, LarpCity or Sony Interactive Entertainment. Grand Theft Auto VI is a trademark of Take-Two Interactive. Story mode only – use at your own risk.")}
          </p>
          <a href="#top" className="ft-top" aria-label={tx("Back to top")}><SiteIcon name="arrowDown" size={18} style={{ transform: 'rotate(180deg)' }} /></a>
        </div>
      </div>
    </footer>
  )
}
