import { useLocale } from '../Locale.jsx'
import { useCallback, useEffect, useRef, useState } from 'react'
import { RELEASES_FALLBACK } from '../content/generated.js'
import { REPO_URL } from '../content/links.js'
import { SiteIcon } from '../ui/icons.jsx'
import { notify } from '../ui/toast.js'

const bundled = RELEASES_FALLBACK.find(r => !r.prerelease)?.assets || []
const busy = phase => ['connecting', 'receiving', 'checking'].includes(phase)

// The toast that confirms a download, with the way to the star.
function confirm(title, name, text) {
  notify({ title, name, text, action: { label: 'Give a star', href: REPO_URL, external: true } })
}

function save(blob, name) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.download = name
  link.href = url
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
}

export function useDownload() {
  const [checking, setChecking] = useState(null)
  const [job, setJob] = useState(null)
  const current = useRef(null)
  useEffect(() => () => current.current?.abort(), [])

  function start(asset) {
    if (current.current) return
    const copy = bundled.find(a => a.url === asset.url && a.size === asset.size && a.digest &&
      (!asset.digest || asset.digest === a.digest))
    if (!copy) {
      // A newer release may appear between site builds. Only the browser can track it.
      setJob({ phase: 'external', asset })
      confirm('Download started', asset.name, statuses.external)
      window.location.assign(asset.url)
      return
    }
    const xhr = new XMLHttpRequest()
    current.current = xhr
    function update(phase, loaded = 0, blob) {
      if (current.current !== xhr) return
      if (!busy(phase)) current.current = null
      setJob({ phase, asset, loaded, blob })
    }
    update('connecting')
    xhr.open('GET', import.meta.env.BASE_URL + 'downloads/' + copy.digest.slice(7) + '.bin')
    xhr.responseType = 'blob'
    xhr.onprogress = e => update('receiving', e.loaded)
    xhr.onerror = xhr.ontimeout = () => update('failed')
    xhr.onabort = () => update('cancelled')
    xhr.onload = async () => {
      const blob = xhr.response
      if (xhr.status !== 200 || blob.size !== asset.size) return update('failed')
      update('checking', blob.size)
      try {
        if (window.crypto?.subtle) {
          const hash = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer())
          const hex = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('')
          if ('sha256:' + hex !== copy.digest) return update('failed')
        }
        if (current.current !== xhr) return
        save(blob, asset.name)
        update('ready', blob.size, blob)
        confirm('Download complete', asset.name, statuses.ready)
      } catch {
        update('failed')
      }
    }
    xhr.send()
  }

  function cancel() {
    current.current?.abort()
    current.current = null
    setJob(j => ({ ...j, phase: 'cancelled' }))
  }
  const close = useCallback(() => setJob(null), [])
  return { job, start, cancel, checking, setChecking, close, active: busy(job?.phase) }
}


function question() {
  const digit = () => Math.floor(Math.random() * 8) + 2
  return [digit(), digit()]
}

function QuickCheck({ onCancel, onReady }) {
  const { tx } = useLocale()
  const [[a, b], setQuestion] = useState(question)
  const [wrong, setWrong] = useState(false)
  const [remaining, setRemaining] = useState(null)
  const input = useRef(null)
  const callback = useRef(onReady)
  useEffect(() => { callback.current = onReady }, [onReady])
  useEffect(() => {
    if (remaining === null) return
    const id = setTimeout(() => {
      if (remaining === 1) callback.current()
      else setRemaining(remaining - 1)
    }, 1000)
    return () => clearTimeout(id)
  }, [remaining])

  function submit(e) {
    e.preventDefault()
    if (Number(input.current.value) === a + b) setRemaining(3)
    else {
      setWrong(true)
      input.current.select()
    }
  }

  return (
    <div className="dl-check" onKeyDown={e => { if (e.key === 'Escape') onCancel() }}>
      {remaining ? (
        <strong role="status">{tx('Download in')} <b key={remaining}>{remaining}</b> {tx("s")}</strong>
      ) : (
        <form onSubmit={submit} aria-label={tx("Quick check")}>
          <label>
            <span>{a} + {b} =</span>
            <input ref={input} inputMode="numeric" pattern="[0-9]{1,2}" required maxLength={2}
              aria-label={tx("Answer") + " · " + a + " + " + b} aria-invalid={wrong} autoFocus autoComplete="off"
              onChange={() => setWrong(false)} />
          </label>
          <button type="submit" className="dl-verify" aria-label={tx("Verify")}><SiteIcon name="check" size={18}/>{tx('Verify')}</button>
          <button type="button" aria-label={tx("New question")} onClick={() => {
            setQuestion(question())
            setWrong(false)
            input.current.value = ''
            input.current.focus()
          }}>↻</button>
        </form>
      )}
      <button type="button" aria-label={tx("Cancel")} onClick={onCancel}><SiteIcon name="x" size={17} /></button>
      {wrong && !remaining && <small role="alert">{tx('Try again')}</small>}
    </div>
  )
}

export function DownloadButton({ transfer, asset, fallback, primary, label }) {
  const { tx } = useLocale()
  const { active, job, start, checking, setChecking, close } = transfer
  const working = active && asset && job.asset.url === asset.url
  const url = asset?.url
  const button = useRef(null)
  useEffect(() => () => setChecking(current => current === url ? null : current), [url, setChecking])
  const css = `btn ${primary ? 'btn-primary' : 'btn-ghost'} dl-btn ${working ? 'is-working' : ''}`
  if (!asset) return <a className={css} href={fallback}>{tx("View release files")}</a>
  if (checking === url) {
    return <QuickCheck key={url} onCancel={() => {
      setChecking(null)
      requestAnimationFrame(() => button.current?.focus())
    }} onReady={() => {
      setChecking(null)
      start(asset)
    }} />
  }
  return (
    <button className={css} ref={button} type="button" disabled={active || !!checking}
      onClick={() => { close(); setChecking(url) }}>
      <SiteIcon name="download" size={19} stroke={2.3} />
      {working ? tx("Downloading…") : label}
    </button>
  )
}

const statuses = {
  connecting: 'Connecting…', receiving: 'Downloading', checking: 'Checking file…',
  ready: 'File received. Check your browser downloads.',
  cancelled: 'Download cancelled', failed: 'Download failed. Retry or use GitHub.',
  external: 'Download handed to your browser. Track it there.',
}

export default function DownloadProgress({ transfer }) {
  const { tx, formatBytes } = useLocale()
  const { job, cancel, start, active, close } = transfer
  useEffect(() => {
    if (job?.phase !== 'ready') return
    const id = setTimeout(close, 12000)
    return () => clearTimeout(id)
  }, [job, close])
  if (!job) return null
  const { phase, asset, loaded, blob } = job
  const percent = phase === 'ready' ? 100 : Math.min(99, Math.floor(100 * loaded / asset.size))
  const pending = phase === 'connecting' || phase === 'checking'
  return (
    <aside className={`dl-progress is-${phase}`} aria-label={tx("Download status")}>
      <div className="dl-progress-top">
        <SiteIcon name={phase === 'ready' ? 'check' : phase === 'failed' ? 'warning' : 'download'} />
        <b>{asset.name}</b>
        <button type="button" aria-label={active ? tx("Cancel download") : tx("Dismiss")} onClick={active ? cancel : close}>
          <SiteIcon name="x" size={18} />
        </button>
      </div>
      {(active || blob) && (
        <div className="dl-track" role="progressbar" aria-label={asset.name}
          aria-valuenow={pending ? undefined : percent}>
          <span style={{ width: pending ? '40%' : percent + '%' }} />
        </div>
      )}
      <div className="dl-progress-foot">
        <span role="status">{tx(statuses[phase])}</span>
        {phase === 'receiving' && <b>{formatBytes(loaded)} / {formatBytes(asset.size)} · {percent}%</b>}
        {blob && <button type="button" onClick={() => save(blob, asset.name)}>{tx("Save again")}</button>}
        {['failed', 'cancelled'].includes(phase) && <button type="button" onClick={() => start(asset)}>{tx("Retry")}</button>}
        {['failed', 'external'].includes(phase) && <a href={asset.url}>{tx("GitHub ↗")}</a>}
      </div>
    </aside>
  )
}
