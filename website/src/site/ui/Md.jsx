// Inline markdown as the repository's documents use it: **bold**, *italic*, `code`, [links](url)
// and <br>. Links are https or on this site. Nothing else (no HTML is ever injected).
//   <Md>{'**L3 + R3** opens the menu, see [docs](https://…)'}</Md>
import { Fragment } from 'react'
import { safeHref } from './safeHref.js'

const TOKEN = /(\*\*([^*]+?)\*\*|\*([^*\s][^*]*?)\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|<br\s*\/?>)/g

export function renderInline(text, keyBase = 'm') {
  const out = []
  let last = 0
  let n = 0
  const src = String(text ?? '')
  for (const m of src.matchAll(TOKEN)) {
    if (m.index > last) out.push(src.slice(last, m.index))
    const key = `${keyBase}${n++}`
    if (m[2] !== undefined) out.push(<strong key={key}>{renderInline(m[2], key)}</strong>)
    else if (m[3] !== undefined) out.push(<em key={key}>{renderInline(m[3], key)}</em>)
    else if (m[4] !== undefined) out.push(<code key={key} className="site-code">{m[4]}</code>)
    else if (m[5] !== undefined) {
      const href = safeHref(m[6])
      const label = renderInline(m[5], key)
      if (!href) out.push(<Fragment key={key}>{label}</Fragment>)
      else {
        const external = href.startsWith('https:')
        out.push(
          <a key={key} href={href} className="site-link"
            {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}>
            {label}
          </a>,
        )
      }
    } else out.push(<br key={key} />)
    last = m.index + m[0].length
  }
  if (last < src.length) out.push(src.slice(last))
  return out
}

export default function Md({ children, as: Tag = Fragment, className }) {
  const content = renderInline(children)
  if (Tag === Fragment) return <span className={`site-md ${className || ''}`}>{content}</span>
  return <Tag className={`site-md ${className || ''}`}>{content}</Tag>
}
