import { useLocale } from '../Locale.jsx'
// Installation in three steps, a send command for every system, and the answers to what usually
// goes wrong -- the content of docs/INSTALLATION.md.
import { useEffect, useRef, useState } from 'react'
import { usePlatform } from '../Platform.jsx'
import { PC, DOCS, ELF_PORT, VICETUNER_PORT } from '../content/links.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Md from '../ui/Md.jsx'
import { SiteIcon } from '../ui/icons.jsx'
import './install.css'

const IP = '192.168.178.50'
const SNIPPETS = [
  {
    id: 'nc',
    label: 'netcat',
    hint: 'Linux · macOS · WSL',
    code: `nc -q 1 ${IP} ${ELF_PORT} < GTM_1002_Loader.elf`,
  },
  {
    id: 'ps',
    label: 'PowerShell',
    hint: 'Windows',
    code: `$ip = "${IP}"   # your PS5's IP
$c = New-Object Net.Sockets.TcpClient($ip, ${ELF_PORT})
$s = $c.GetStream(); $b = [IO.File]::ReadAllBytes("GTM_1002_Loader.elf")
$s.Write($b, 0, $b.Length); $s.Close(); $c.Close()`,
  },
  {
    id: 'tool',
    label: 'Other tools',
    hint: 'payload sender · PS5Upload',
    text: 'Send GTM_1002_Loader.elf to your PS5’s IP address on port 9021 with PS5Upload or a similar tool.',
  },
]

const pcSteps = tx => [
  {
    n: 1,
    title: 'Prepare the files',
    body: <p>{tx("Back up your story saves and close GTA VI. Extract the entire")} <a href="#download" className="site-link">PC (XBOX) ZIP</a> {tx("into one folder. If you chose the standalone installer, keep your internet connection active.")}</p>,
  },
  {
    n: 2,
    title: 'Choose your runner',
    body: <>
      <p>{tx("Run the installer and select the folder for your runner.")} <code className="site-code">{PC.installer}</code></p>
      <p>LarpCity, larp-amd, Gimzzy, TEQUILA → <b>bin/</b><br />Vodka, vodka-rdna, MiniXS → <b>.exe</b></p>
      <p className="in-note">{tx("The installer checks file hashes and saves replaced files under GTM-backups. Run it again to update.")}</p>
    </>,
  },
  {
    n: 3,
    title: 'Open the menu',
    body: <p>{tx("Launch your runner and load a story save.")} <kbd className="kbd">F5</kbd> / <a className="site-link" href="#controls">{tx("controller combination")}</a>{tx(". The first launch can take longer while shaders compile.")}</p>,
  },
]

const PC_FAQ = [
  { q: 'F5 does nothing', a: 'Check the **mods/GTM** folder in the runner you started. Look for GTM_host.log and GTM-pc.log. If either is missing, close the game and run the installer again.' },
  { q: 'Do I still need ScriptHook VI?', a: 'No. The PC (XBOX) package includes GTM Host. If the installer reports a conflict with another loader, check the PC (XBOX) guide before continuing.' },
  { q: 'Why are some categories missing?', a: 'Patches, Vice Extras, Info & Display and the ViceTuner tools are only available on PS5. The PC (XBOX) menu uses English and starts with all mods off.' },
  { q: 'Why does V open the map?', a: 'Check your runner’s **bindings.ini**. Assign View to a different key to free up V for camera distance.' },
  { q: 'Where did my cash go?', a: 'If your character has no wallet yet, the money goes into the bank. Pick up cash once in the game to enable cash in hand.' },
]

const ps5Steps = (tx, usb) => [
  {
    n: 1,
    title: 'Download',
    body: (
      <>
        <p>{tx("Download GTM_1002_Loader.elf (or GTM+VT_1002_Loader.elf with ViceTuner) or extract them from the PS5 ZIP. For the menu-only file, follow the full guide.")}</p>
        <a href="#download" className="btn btn-ghost btn-sm">
          <SiteIcon name="download" size={16} /> {tx("Latest release")}
        </a>
      </>
    ),
  },
  {
    n: 2,
    title: usb ? 'USB · Payload Manager' : 'Send it to the PS5',
    body: usb ? (
      <>
        <ol className="in-list">
          <li>{tx("Copy GTM_1002_Loader.elf to the root of the USB drive, outside any folder. Connect it to the PS5.")}</li>
          <li>{tx("Keep GTA VI closed. Open Payload Manager on the PS5 and enable")} <b>Settings → Scan USB Payloads</b>.</li>
          <li>{tx("Select GTM_1002_Loader.elf on the USB drive and launch it directly on the PS5. You can also import it into the internal library.")}</li>
        </ol>
        <p className="in-note">USB Storage → GTM_1002_Loader.elf</p>
        <a className="site-link" href="https://github.com/itsPLK/ps5-payload-manager" target="_blank" rel="noreferrer noopener">PS5 Payload Manager ↗</a>
      </>
    ) : (
      <>
        <ol className="in-list">
          <li>{tx("Start the jailbreak and the ELF loader on your PS5. Stay on the home screen with GTA VI closed.")}</li>
          <li>{tx("Use the IP address of your PS5 from the network settings.")}</li>
          <li>{tx("Send the file to")} <code className="site-code">&lt;PS5-IP&gt;:{ELF_PORT}</code>.</li>
        </ol>
        <SendCode />
        <p className="in-note">{tx("Replace the example address with your PS5 address.")} <code className="site-code">{IP}</code></p>
      </>
    ),
  },
  {
    n: 3,
    title: 'Start the game',
    body: (
      <>
        <ol className="in-list">
          <li>{tx("Start GTA VI and load a story save.")}</li>
          <li>{tx("The menu starts automatically after about two seconds.")}</li>
          <li>{tx("Open it with")} <span className="in-combo"><kbd className="kbd">L3</kbd>+<kbd className="kbd">R3</kbd>+<kbd className="kbd">L1</kbd>+<kbd className="kbd">R1</kbd></span> {tx("– all four together.")}</li>
        </ol>
        <p className="in-note">{tx("It starts on its own on every later game start too, until the PS5 restarts or goes to rest mode. Then repeat step 2.")}</p>
      </>
    ),
  },
]

const FAQ = [
  {
    q: 'The menu does not appear',
    a: 'Check the game version (**01.002.001** or **01.003.001**) and take the files for it. Send the loader **before** starting the game, and wait until story mode has fully loaded.',
  },
  {
    q: '“ALREADY RUNNING”, or the menu does not come back after sending again',
    a: 'The menu is already running and cannot be loaded twice. Quit and restart GTA VI: the loader starts the menu again by itself.',
  },
  {
    q: 'The PATCHES tab shows no ViceTuner settings',
    a: 'ViceTuner does not answer (this can happen after rest mode). Close GTA VI and wait a moment, or send `GTM+VT_1002_Loader.elf` again: the loader restarts ViceTuner.',
  },
  {
    q: 'The colours look wrong (red and blue swapped)',
    a: 'Set *Info & Display → Display Mode* to **Auto**.',
  },
  {
    q: 'A feature gets in the way',
    a: 'Hold **D-pad ←** for 1 second: it turns all mods off at once.',
  },
  {
    q: 'Where do I set FPS, 120 Hz and frame generation?',
    details: `http://<PS5-IP>:${VICETUNER_PORT} · Patches → Unlock hidden settings → Settings → PATCHES`,
    a: 'Open ViceTuner in your browser or in the PATCHES tab. Enable frame generation before launching GTA VI.',
  },
  {
    q: 'How do I change the language or the menu buttons?',
    a: '*Info & Display → Language* switches between **English** and **German** at once. *Info & Display → Change menu buttons*: press ✕, hold 2 to 4 buttons together and let go; ◯ alone cancels, *Default menu buttons* goes back to L3 + R3 + L1 + R1.',
  },
  {
    q: 'It crashed – how do I report it?',
    details: '/data/GTM.log · /data/GTM/loader.log · /data/vicetuner/vicetuner.log',
    a: 'Restart the game. Include the relevant logs in your bug report after removing personal details.',
  },
  {
    q: 'How do I remove it?',
    a: 'It installs nothing permanently and is gone after the PS5 restarts. To delete the settings too, remove `/data/GTM` and `/data/vicetuner` on the PS5 (e.g. via FTP).',
  },
]

function CopyButton({ text }) {
  const { tx } = useLocale()
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const t = document.createElement('textarea')
      t.value = text
      document.body.appendChild(t)
      t.select()
      document.execCommand('copy')
      t.remove()
    }
    setDone(true)
    setTimeout(() => setDone(false), 1600)
  }
  return (
    <button type="button" className={`in-copy ${done ? 'is-done' : ''}`} onClick={copy} aria-label={done ? tx("Copied") : tx("Copy to clipboard")}>
      <SiteIcon name={done ? 'check' : 'copy'} size={15} stroke={2.2} />
      <span>{done ? tx("Copied") : tx("Copy")}</span>
    </button>
  )
}

function SendCode() {
  const { tx } = useLocale()
  const [tab, setTab] = useState('nc')
  const s = SNIPPETS.find((x) => x.id === tab)
  return (
    <div className="in-code">
      <div className="in-tabs" role="tablist" aria-label={tx("How to send the file")}>
        {SNIPPETS.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={tab === x.id} className={tab === x.id ? 'is-on' : ''} onClick={() => setTab(x.id)}>
            {tx(x.label)}
            <small>{tx(x.hint)}</small>
          </button>
        ))}
      </div>
      <div key={tab} className="in-code-body" role="tabpanel">
        {s.code ? (
          <>
            <pre><code>{s.code}</code></pre>
            <CopyButton text={s.code} />
          </>
        ) : (
          <p className="in-code-text"><Md>{tx(s.text)}</Md></p>
        )}
      </div>
    </div>
  )
}

// The line beside the steps fills up as the steps scroll past.
function useLineProgress() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const mid = window.innerHeight * 0.6
      const p = Math.max(0, Math.min(1, (mid - r.top) / r.height))
      el.style.setProperty('--line', p.toFixed(3))
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])
  return ref
}

export default function Install() {
  const { tx } = useLocale()
  const { pc } = usePlatform()
  const [usb, setUsb] = useState(false)
  const line = useLineProgress()
  const [open, setOpen] = useState(0)
  useEffect(() => setOpen(0), [pc])
  return (
    <Section
      id="install"
      eyebrow={tx("Installation")}
      title={pc ? tx("Install on Windows") : tx("Install on PS5")}
      intro={pc ? tx("One installer for all listed PC ports.") : tx("Use GTM_1002_Loader.elf for automatic startup, or GTM+VT_1002_Loader.elf with ViceTuner.")}
      aside={(
        <a href={pc ? DOCS.pc : DOCS.installation} target="_blank" rel="noreferrer noopener" className="btn btn-ghost btn-sm">
          {tx("Full guide")} <SiteIcon name="external" size={16} />
        </a>
      )}
    >
      <Reveal className="in-easy glass-card">
        <SiteIcon name="zap" size={24} stroke={2} />
        <div>
          <h3>{tx("Easiest way: GTM Remote Loader")}</h3>
          <p>{pc ? tx("The Windows app finds your runner and installs, repairs, updates or removes the menu.")
            : tx("The Windows app downloads the files and sends them to your PS5, or installs them in Payload Manager.")}</p>
        </div>
        <a href="#download" className="btn btn-primary btn-sm">
          <SiteIcon name="download" size={16} /> {tx("Download Remote Loader")}
        </a>
      </Reveal>
      <p className="in-manual">{tx("Or by hand:")}</p>
      {!pc && <div className="in-method" role="group" aria-label={tx("Installation")}>
        <button type="button" aria-pressed={!usb} onClick={() => setUsb(false)}>
          <SiteIcon name="globe" size={18} /> {tx("Network")}
        </button>
        <button type="button" aria-pressed={usb} onClick={() => setUsb(true)}>
          <SiteIcon name="cpu" size={18} /> {tx("USB · Payload Manager")}
        </button>
      </div>}
      <ol ref={line} className="in-steps">
        {(pc ? pcSteps(tx) : ps5Steps(tx, usb)).map((s, i) => (
          <Reveal as="li" key={s.n} index={i} stagger={120} from="left" className="in-step">
            <span className="in-num" aria-hidden="true">{s.n}</span>
            <div className="in-step-card glass-card">
              <h3>{tx(s.title)}</h3>
              <div className="in-step-body">{s.body}</div>
            </div>
          </Reveal>
        ))}
      </ol>

      <div className="in-faq">
        <Reveal>
          <h3 className="in-faq-title">{tx("Troubleshooting & questions")}</h3>
        </Reveal>
        <div className="in-faq-list">
          {(pc ? PC_FAQ : FAQ).map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} index={i} stagger={40} className={`in-faq-item ${isOpen ? 'is-open' : ''}`}>
                <h4>
                  <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{tx(f.q)}</span>
                    <SiteIcon name="plus" size={18} stroke={2.3} className="in-faq-icon" />
                  </button>
                </h4>
                <div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="in-faq-a">
                  <div><p><Md>{tx(f.a)}</Md>{f.details && <><br /><code>{f.details}</code></>}</p></div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
