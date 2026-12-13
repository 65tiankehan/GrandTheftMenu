import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { usePlatform } from '../Platform.jsx'
import { useLocale } from '../Locale.jsx'
import useReleases from '../lib/useReleases.js'
import { ISSUES_URL } from '../content/links.js'
import { SiteIcon, GitHubMark } from '../ui/icons.jsx'
import './bug.css'

export default function BugReport({ onOpen }) {
  const { tx } = useLocale()
  const { label } = usePlatform()
  const { latest } = useReleases()
  const dialog = useRef(null)
  const [notice, setNotice] = useState('')
  const version = latest?.tag || ''
  const title = tx('Report a bug')

  function report(form) {
    const data = new FormData(form)
    const field = key => data.get(key).trim()
    const heading = '[' + field('platform') + '] ' + field('summary')
    const body = [
      ['GrandTheftMenu', version],
      [tx('What happened?'), field('problem')],
      [tx('Steps to reproduce'), field('steps')],
    ].filter(([, value]) => value).map(([name, value]) => '### ' + name + '\n' + value).join('\n\n')
    return { title: heading, body }
  }

  return <>
    <button className="bug-button" type="button" aria-label={title} title={title} aria-haspopup="dialog"
      onClick={() => {
        onOpen?.()
        setNotice('')
        dialog.current.showModal()
        dialog.current.scrollTop = 0
      }}>
      <SiteIcon name="bug" size={20} /><span>{title}</span>
    </button>
    {createPortal(
      <dialog className="bug-dialog" ref={dialog} aria-labelledby="bug-title"
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
        <form key={label} onSubmit={e => {
          e.preventDefault()
          const params = new URLSearchParams(report(e.currentTarget))
          window.open(ISSUES_URL + '/new?' + params, '_blank', 'noopener,noreferrer')
        }}>
          <div className="bug-top">
            <span className="site-eyebrow"><SiteIcon name="bug" /> GrandTheftMenu {version}</span>
            <button type="button" aria-label={tx('Close')} onClick={() => dialog.current.close()}><SiteIcon name="x" /></button>
          </div>
          <h2 id="bug-title">{title}</h2>
          <label>{tx('Platform')}
            <select name="platform" defaultValue={label}>
              <option>PS5</option><option>PC (XBOX)</option><option value="Website">{tx('Site')}</option>
            </select>
          </label>
          <label>{tx('Summary')} *
            <input name="summary" required pattern=".*\S.*" maxLength={100} />
          </label>
          <label>{tx('What happened?')} *
            <textarea name="problem" required maxLength={650} rows={4}
              onChange={e => e.target.setCustomValidity(e.target.value.trim() ? '' : tx('What happened?'))} />
          </label>
          <label>{tx('Steps to reproduce')}
            <textarea name="steps" maxLength={550} rows={3} />
          </label>
          <p>{tx('Review your report on GitHub before publishing. Issues are public. Leave out personal information.')}</p>
          <div className="bug-actions">
            <button type="button" className="btn btn-ghost btn-sm" onClick={async e => {
              const { title, body } = report(e.currentTarget.form)
              try {
                await navigator.clipboard.writeText(title + '\n\n' + body)
                setNotice('Copied')
              } catch { setNotice('Copy failed') }
            }}><span role="status">{tx(notice || 'Copy report')}</span></button>
            <button className="btn btn-primary btn-sm" type="submit"><GitHubMark size={17} />{tx('Continue to GitHub')}</button>
          </div>
        </form>
      </dialog>, document.body)}
  </>
}
