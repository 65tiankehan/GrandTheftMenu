import { useLocale } from '../Locale.jsx'
import { createPortal } from 'react-dom'
import { useState } from 'react'
import useReleases from '../lib/useReleases.js'
import { PlatformSwitch, usePlatform } from '../Platform.jsx'
import { DOCS, ELF_PORT, GAME, PC, RELEASES_URL } from '../content/links.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import LightningFrame from '../ui/LightningFrame.jsx'
import usePointerGlow from '../ui/usePointerGlow.js'
import { SiteIcon } from '../ui/icons.jsx'
import DownloadProgress, { DownloadButton, useDownload } from './DownloadProgress.jsx'
import './download.css'

const PC_FILES = [
  {
    name: PC.installer,
    recommended: true,
    title: 'Standalone installer',
    text: 'Use this smaller download if you have an internet connection during setup. The installer fetches the latest PC (XBOX) package for you.',
    points: ['Downloads the menu automatically', 'Checks file hashes', 'Backs up replaced files'],
    action: 'Download installer',
  },
  {
    name: 'PC (XBOX) package',
    pattern: /^GTM_v[\d.]+_PC-XBOX\.zip$/i,
    title: 'Menu + GTM Host + installer',
    text: 'Extract the complete ZIP and run the included installer with the game closed. It uses the files in the package, so setup works offline.',
    points: ['LarpCity and Vodka', 'No ScriptHook VI required', 'Keyboard and controller support'],
    action: 'Download PC (XBOX) ZIP',
  },
]

const PS5_ZIP = { name: 'PS5 package', pattern: /^GTM_v[\d.]+_PS5\.zip$/i }
const PS5_FILES = [
  {
    name: 'GTM_Loader.elf',
    recommended: true,
    title: 'Loader + ViceTuner + menu',
    text: 'Start the loader on the PS5 home screen before launching GTA VI. The menu starts automatically when you load a story save.',
    points: ['Automatic startup', 'ViceTuner included', 'FPS, 120 Hz and frame generation'],
  },
  {
    name: 'GTM.elf',
    title: 'Menu only',
    text: 'Just the menu, without ViceTuner. Send it once story mode has loaded – for when you run ViceTuner yourself or don’t want it.',
    points: ['Smallest setup', 'Send after story mode loaded', 'No FPS tools'],
  },
]

const PC_REQUIREMENTS = [
  { icon: 'monitor', title: 'Windows 10 or 11', text: '64-bit with DirectX 12' },
  { icon: 'tag', title: 'GTA VI · Xbox Series ' + PC.version, text: 'Your own copy of game_scarlett_master.exe' },
  { icon: 'cpu', title: 'LarpCity or Vodka', text: 'Installed and running the supported game build' },
  { icon: 'keyboard', title: 'Keyboard or controller', text: 'Xbox, DualSense or DualShock 4' },
]

const PS5_REQUIREMENTS = [
  { icon: 'playstation', title: 'PS5 or PS5 Pro', text: 'with a jailbreak' },
  { icon: 'cpu', title: 'USB · Payload Manager', text: 'USB drive or network transfer' },
  { icon: 'terminal', title: 'ELF loader', text: 'Network', suffix: ' · ' + ELF_PORT },
  { icon: 'tag', title: `GTA VI ${GAME.version}`, text: 'title ID', suffix: ' ' + GAME.titleId },
  { icon: 'globe', title: 'Network', text: 'PS5 and PC (XBOX) on one network' },
]

function FileCard({ file, asset, release, index, transfer }) {
  const { tx, formatBytes, formatNumber } = useLocale()
  const glow = usePointerGlow({ tilt: 3 })
  const url = asset?.url || release?.url || RELEASES_URL
  const name = asset?.name || file.name
  return (
    <Reveal index={index} stagger={120} from="scale" className="dl-cell">
      <article ref={glow} className={`dl-card glass-card has-rim ${file.recommended ? 'is-recommended' : ''}`}>
        {file.recommended && <LightningFrame radius={22} seed={13} speed={5.5} amplitude={2} />}
        <div className="dl-card-head">
          <span className="dl-file-icon">
            <SiteIcon name={file.recommended ? 'zap' : 'cpu'} size={24} stroke={2} />
          </span>
          {file.recommended
            ? <span className="chip">{tx("★ Recommended")}</span>
            : <span className="chip chip-muted">{tx("Alternative")}</span>}
        </div>
        <h3 className="dl-name">{name}</h3>
        <p className="dl-title">{tx(file.title)}</p>
        <DownloadButton transfer={transfer} asset={asset} fallback={url}
          primary={file.recommended} label={file.action ? tx(file.action) : tx('Download') + ' ' + name} />
        <p className="dl-text">{tx(file.text)}</p>
        <ul className="dl-points">
          {file.points.map((p) => <li key={p}><SiteIcon name="check" size={15} stroke={2.6} />{tx(p)}</li>)}
        </ul>
        <div className="dl-meta">
          {asset?.size > 0 && <span><SiteIcon name="download" size={14} />{formatBytes(asset.size)}</span>}
          {asset?.downloads > 0 && <span>{formatNumber(asset.downloads)} {tx("downloads")}</span>}
        </div>
      </article>
    </Reveal>
  )
}

export default function Download() {
  const { tx, formatBytes, formatDate } = useLocale()
  const { latest, releases, live } = useReleases()
  const [showOld, setShowOld] = useState(false)
  const { pc, label } = usePlatform()
  const files = pc ? PC_FILES : PS5_FILES
  const requirements = pc ? PC_REQUIREMENTS : PS5_REQUIREMENTS
  const asset = (file) => latest?.assets.find(a => file.pattern ? file.pattern.test(a.name) : a.name === file.name)
  const transfer = useDownload()
  const zip = asset(PS5_ZIP)
  const hashes = asset({ name: 'SHA256SUMS.txt' })
  const older = releases.filter((r) => r !== latest)

  return (
    <Section
      id="download"
      eyebrow={tx("Download")}
      title={tx('Get the menu for') + ' ' + label}
      aside={<PlatformSwitch />}
    >
      {latest && (
        <div className="dl-release">
          <span className={`dl-live ${live ? 'is-live' : ''}`}>
            <span className="dot-live" />
            {live ? tx("GitHub release") : tx("Latest known release")}
          </span>
          <b>{latest.tag}</b>
          <span>{formatDate(latest.date)}</span>
          <a href={latest.url || RELEASES_URL} target="_blank" rel="noreferrer noopener" className="site-link">
            {tx("Release notes")} <SiteIcon name="external" size={13} />
          </a>
        </div>
      )}
      <div className="dl-grid">
        {files.map((f, i) => <FileCard key={f.name} file={f} asset={asset(f)} release={latest} index={i} transfer={transfer} />)}
      </div>

      {!pc && (
        <article className="dl-bundle glass-card">
          <div>
            <h3>{zip?.name || 'PS5 ZIP'}</h3>
            <p>{tx("Both ELF files and the quick start guide")}{zip && ' · ' + formatBytes(zip.size)}</p>
          </div>
          <DownloadButton transfer={transfer} asset={zip} fallback={latest?.url || RELEASES_URL} label={tx("Download PS5 ZIP")} />
        </article>
      )}
      {createPortal(<DownloadProgress transfer={transfer} />, document.body)}

      <Reveal className="dl-once">
        <SiteIcon name="info" size={18} />
        <a href="#install" className="site-link">{tx("Install on")} {label}</a>
        {hashes && <a className="site-link" href={hashes.url}>{tx("SHA-256 checksums")}</a>}
      </Reveal>

      <div className="dl-lower">
        <Reveal className="dl-req glass-card">
          <h3 className="dl-sub">{tx("What you need")}</h3>
          <ul>
            {requirements.map((r, i) => (
              <li key={r.title} style={{ '--i': i }}>
                <span className="dl-req-icon"><SiteIcon name={r.icon} size={20} /></span>
                <span><b>{tx(r.title)}</b><small>{tx(r.text)}{r.suffix}</small></span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="dl-warn" role="note">
          <div className="dl-warn-head">
            <SiteIcon name="warning" size={22} stroke={2.2} />
            <h3>{tx("Read this first")}</h3>
          </div>
          <ul>
            <li><b>{tx("Single player / story mode only.")}</b> {tx("Never use it online.")}</li>
            {pc ? <>
              <li><b>{tx("Xbox Series")} {PC.version}</b> {tx("· Windows. Download the game and runner separately.")}</li>
              <li>{tx("English only. Mission replay and the handling editor are experimental. Settings reset on launch.")}</li>
            </> : <li><b>GTA VI {GAME.version}</b> (<code className="site-code">{GAME.titleId}</code>{tx(") · Only this build is supported. Game updates require a new menu version.")}</li>}
            <li>{tx("Use at your own risk.")} <b>{tx("Back up your save games first.")}</b></li>
          </ul>
        </Reveal>
      </div>

      {older.length > 0 && (
        <Reveal className="dl-older">
          <button type="button" className="dl-older-toggle" aria-expanded={showOld} onClick={() => setShowOld((v) => !v)}>
            <SiteIcon name="chevronDown" size={18} className={showOld ? 'is-open' : ''} />
            {tx("Older releases (")}{older.length})
          </button>
          <div className={`dl-older-body ${showOld ? 'is-open' : ''}`}>
            <div>
              <ul>
                {older.map((r) => (
                  <li key={r.tag}>
                    <a href={r.url} target="_blank" rel="noreferrer noopener">
                      <b>{r.tag}</b>
                      <span>{formatDate(r.date)}</span>
                      <span className="dl-older-assets">{r.assets.map((a) => a.name).join(' · ')}</span>
                      <SiteIcon name="external" size={14} />
                    </a>
                  </li>
                ))}
              </ul>
              <a href={RELEASES_URL} target="_blank" rel="noreferrer noopener" className="site-link">{tx("All releases on GitHub")}</a>
              {' · '}
              <a href={DOCS.changelog} target="_blank" rel="noreferrer noopener" className="site-link">{tx("Changelog file")}</a>
            </div>
          </div>
        </Reveal>
      )}
    </Section>
  )
}
