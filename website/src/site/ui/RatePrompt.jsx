// Asks for a GitHub star and a 0–6 rating: after a download, or after a while on the page.
// GitHub has no link which stars a repository, so the button opens it and the visitor clicks Star.
import { useEffect, useRef, useState } from 'react'
import { useLocale } from '../Locale.jsx'
import { REPO_URL } from '../content/links.js'
import { GitHubMark } from './icons.jsx'
import './rate.css'

const KEY = 'gtm-rate' // 'done', or the time before which we do not ask again
const SNOOZE = 7 * 24 * 3600 * 1000
const AFTER_VISIT = 90_000
const AFTER_DOWNLOAD = 2500

const read = () => { try { return localStorage.getItem(KEY) } catch { return null } }
const write = value => { try { localStorage.setItem(KEY, value) } catch { /* storage off */ } }
const due = () => read() !== 'done' && !(Number(read()) > Date.now())

export default function RatePrompt() {
  const { tx, language } = useLocale()
  const dialog = useRef(null)
  const [stars, setStars] = useState(null)
  const [state, setState] = useState('ask') // ask | sending | sent | failed

  useEffect(() => {
    const forced = new URLSearchParams(location.search).has('rate')
    let timer = 0
    let shown = false
    const open = delay => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        const box = dialog.current
        // Never on top of the loading overlay or another dialog.
        if (!box || box.open || document.querySelector('dialog[open], [aria-modal="true"]')) return open(10_000)
        shown = true
        box.showModal()
      }, delay)
    }
    const onClick = event => {
      if (!shown && due() && event.target.closest?.('a[href*="downloads/"], a[href*="/releases/"]')) open(AFTER_DOWNLOAD)
    }
    if (forced) open(500)
    else if (due()) open(AFTER_VISIT)
    document.addEventListener('click', onClick, true)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('click', onClick, true)
    }
  }, [])

  // Closing without an answer only postpones the question.
  const onClose = () => { if (read() !== 'done') write(String(Date.now() + SNOOZE)) }

  async function send() {
    setState('sending')
    try {
      const response = await fetch(import.meta.env.BASE_URL + 'rate.php', {
        method: 'POST',
        body: new URLSearchParams({ stars, source: 'website', lang: language }),
      })
      if (response.status !== 204) throw new Error(String(response.status))
      write('done')
      setState('sent')
    } catch {
      setState('failed')
    }
  }

  return (
    <dialog ref={dialog} className="rate glass-card" aria-labelledby="rate-title" onClose={onClose}>
      <p className="rate-heart" aria-hidden="true">♥</p>
      <h2 id="rate-title">{tx('Enjoying Grand Theft Menu?')}</h2>
      <p>{tx('Leave us a heart on GitHub: open the page and click “Star” at the top right. It helps a lot.')}</p>
      <a className="btn btn-primary" href={REPO_URL} target="_blank" rel="noreferrer noopener" onClick={() => write('done')}>
        <GitHubMark size={17} /> {tx('Give a star on GitHub')}
      </a>

      <fieldset disabled={state === 'sending' || state === 'sent'}>
        <legend>{tx('Your rating (0 to 6 stars)')}</legend>
        <div className="rate-stars">
          {[0, 1, 2, 3, 4, 5, 6].map(n => (
            <label key={n} className={n === 0 ? 'rate-zero' : stars >= n ? 'is-on' : ''}>
              <input type="radio" name="stars" value={n} checked={stars === n} onChange={() => setStars(n)}
                aria-label={`${n} / 6`} />
              <span aria-hidden="true">{n === 0 ? '0' : '★'}</span>
            </label>
          ))}
        </div>
        <button type="button" className="btn btn-ghost btn-sm" disabled={stars === null} onClick={send}>
          {tx('Send rating')}{stars === null ? '' : ` (${stars} / 6)`}
        </button>
      </fieldset>
      <p className="rate-note" role="status">
        {state === 'sent' ? tx('Thank you for your rating!')
          : state === 'failed' ? tx('The rating could not be sent. Please try again later.')
            : tx('Anonymous: your rating is saved without your name or IP address.')}
      </p>
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => dialog.current.close()}>
        {state === 'sent' ? tx('Close') : tx('Later')}
      </button>
    </dialog>
  )
}
