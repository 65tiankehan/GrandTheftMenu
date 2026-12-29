// About the person behind the project and a contact form. The form is frontend only for now: it
// checks the fields, then offers the message as a copy or a prefilled GitHub issue. As soon as
// CONTACT_EMAIL is set in content/links.js, the same form opens the mail app instead.
import { useState } from 'react'
import { useLocale } from '../Locale.jsx'
import { CONTACT_EMAIL, ISSUES_URL, REPO_URL } from '../content/links.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import { GitHubMark, SiteIcon } from '../ui/icons.jsx'
import './contact.css'

const TOPICS = ['Bug report', 'Feedback', 'Question', 'Something else']
const PUBLIC_NOTE = 'Your message becomes a public GitHub issue that everyone can read. Do not include personal details.'

// Without an inbox the message goes into a public GitHub issue: no name and no email address are asked for.
function messageOf(draft) {
  return `[GrandTheftMenu] ${draft.subject}\n\n${draft.message}`
}

export default function Contact() {
  const { tx } = useLocale()
  const [draft, setDraft] = useState(null)
  const [notice, setNotice] = useState('')

  function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const field = key => String(data.get(key) || '').trim()
    const next = {
      name: field('name'),
      email: field('email'),
      subject: field('subject'),
      message: field('message'),
    }
    setNotice('')
    if (CONTACT_EMAIL) {
      const subject = `[GrandTheftMenu] ${next.subject}`
      const body = `${next.message}\n\n— ${next.name} (${next.email})`
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      return
    }
    setDraft(next)
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(messageOf(draft))
      setNotice('Copied')
    } catch {
      setNotice('Copy failed')
    }
  }

  const issue = draft && (ISSUES_URL + '/new?' + new URLSearchParams({
    title: `[Contact] ${draft.subject}`,
    body: `### Message\n${draft.message}`,
  }))

  return (
    <Section
      id="contact"
      eyebrow={tx('Contact / About me')}
      title={tx('Get in touch')}
      className="contact"
    >
      <div className="contact-grid">
        <Reveal className="contact-about">
          <p>{tx("Hi, I'm Maurice – 24, from Germany, and Grand Theft Menu is my hobby project: no studio, no team, just me and a lot of late nights.")}</p>
          <p>{tx('Found a bug, have an idea or just want to say hi? Send me a message.')}</p>
          <div className="contact-links">
            <a className="btn btn-ghost btn-sm" href={REPO_URL} target="_blank" rel="noreferrer noopener">
              <GitHubMark size={17} /> GitHub
            </a>
            <a className="btn btn-ghost btn-sm" href={ISSUES_URL} target="_blank" rel="noreferrer noopener">
              <SiteIcon name="bug" size={17} /> {tx('Report a bug')}
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="contact-card glass-card has-rim">
          <form onSubmit={submit} onChange={() => { if (draft) setDraft(null); if (notice) setNotice('') }}>
            {CONTACT_EMAIL ? (
              <div className="contact-row">
                <label>{tx('Name')}
                  <input name="name" required maxLength={80} autoComplete="name" />
                </label>
                <label>{tx('Email')}
                  <input name="email" type="email" required maxLength={120} autoComplete="email" />
                </label>
              </div>
            ) : (
              <p>{tx(PUBLIC_NOTE)}</p>
            )}
            <label>{tx('Subject')}
              <select name="subject" defaultValue={TOPICS[0]}>
                {TOPICS.map(t => <option key={t}>{tx(t)}</option>)}
              </select>
            </label>
            <label>{tx('Message')}
              <textarea name="message" required rows={5} maxLength={1200} />
            </label>
            <div className="contact-actions">
              <button className="btn btn-primary" type="submit">
                <SiteIcon name="send" size={18} stroke={2.2} />{tx('Send message')}
              </button>
            </div>

            {draft && (
              <div className="contact-result" role="status">
                <p>
                  <SiteIcon name="info" size={17} />
                  <span>{tx('The contact form is not connected to an inbox yet. Copy your message or open it as a GitHub issue for now.')}</span>
                </p>
                <div className="contact-result-actions">
                  <button type="button" className="btn btn-ghost btn-sm" onClick={copy}>
                    <SiteIcon name="copy" size={16} />{tx(notice || 'Copy message')}
                  </button>
                  <a className="btn btn-primary btn-sm" href={issue} target="_blank" rel="noreferrer noopener">
                    <GitHubMark size={16} />{tx('Continue to GitHub')}
                  </a>
                </div>
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
