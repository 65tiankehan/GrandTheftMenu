// A heading whose words rise one after another when it scrolls into view.
import { createElement } from 'react'
import { useInView } from './Reveal.jsx'

export default function SplitText({ as = 'span', text, className = '', delay = 0, wordClassName = '' }) {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const words = String(text).split(/\s+/).filter(Boolean)
  return createElement(as, {
    ref,
    className: `${inView ? 'is-in' : ''} ${className}`,
    style: { '--split-delay': `${delay}ms` },
    'aria-label': text,
  }, words.map((w, i) => (
    <span key={i} className="split-word" aria-hidden="true">
      <span className={wordClassName} style={{ '--i': i }}>{w}</span>
      {i < words.length - 1 ? '\u00a0' : ''}
    </span>
  )))
}
