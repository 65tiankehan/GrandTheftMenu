// Translating a label and finding what a row does: a port of menu/src/lang.cpp
// (Lang::Tr, Lang::TrParts, Lang::Describe) over the generated langData.js.
import { DESC, LANGUAGES, TEXT } from './langData.js'

export { LANGUAGES }

// Lang::Tr: the label in the chosen language, or the English one when it is not in the file.
export function tr(lang, text) {
  if (!text) return ''
  const table = TEXT[lang]
  return (table && table[text]) || text
}

const SEPARATORS = ['  |  ', ': ', ' - ']

// Lang::TrParts: a label built from two translated parts ("Chapter 1: ...") is split and
// translated piece by piece when the whole is not in the file.
export function trParts(lang, text) {
  if (!text) return ''
  const whole = tr(lang, text)
  if (whole !== text) return whole
  for (const sep of SEPARATORS) {
    const at = text.indexOf(sep)
    if (at < 0) continue
    return tr(lang, text.slice(0, at)) + sep + trParts(lang, text.slice(at + sep.length))
  }
  return text
}

// Lang::Describe: what the selected row does. The keys are tried in the game's order, and a
// "%s" in the line stands for the row's own label.
export function describe(lang, page, label) {
  const table = DESC[lang] || {}
  const english = DESC.en || {}
  for (const key of [`${page}/${label}`, label, `${page}/*`]) {
    const line = table[key] !== undefined ? table[key] : english[key]
    if (line === undefined || line === '') continue
    return line.includes('%s') ? line.replace('%s', trParts(lang, label)) : line
  }
  return ''
}
