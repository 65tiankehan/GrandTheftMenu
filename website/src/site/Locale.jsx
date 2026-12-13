import { createContext, startTransition, use, useContext, useLayoutEffect, useMemo, useState } from 'react'
import { formatNumber, formatBytes, formatDate } from './lib/format.js'
import { SiteIcon } from './ui/icons.jsx'

const languages = {
  en: 'English', de: 'Deutsch', tr: 'Türkçe', nl: 'Nederlands',
  fr: 'Français', es: 'Español', pl: 'Polski', ru: 'Русский',
}
const dictionaries = import.meta.glob('./locales/*.json', { import: 'default' })
const pending = new Map()

// Keep one stable promise per locale for React. English is embedded in the components.
function dictionary(language) {
  if (!pending.has(language)) {
    const load = dictionaries['./locales/' + language + '.json']
    pending.set(language, load().catch(() => null))
  }
  return pending.get(language)
}

const storageKey = 'gtm-site-language'
const Locale = createContext(null)
export const useLocale = () => useContext(Locale)

function initialLanguage() {
  try {
    const saved = localStorage.getItem(storageKey)
    if (Object.hasOwn(languages, saved)) return saved
  } catch { /* Private browsing can disable storage. */ }
  const browser = navigator.language.split('-')[0]
  return Object.hasOwn(languages, browser) ? browser : 'en'
}

export function LocaleProvider({ children }) {
  const [requested, setLanguage] = useState(initialLanguage)
  const strings = requested === 'en' ? null : use(dictionary(requested))
  const language = strings ? requested : 'en'
  const value = useMemo(() => {
    const tx = key => strings?.[key] || key
    return {
      language, setLanguage, tx,
      formatNumber: n => formatNumber(n, language),
      formatDate: d => formatDate(d, language),
      formatBytes: n => formatBytes(n, language),
    }
  }, [language, strings])

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.title = 'GrandTheftMenu - ' + value.tx('The GTA VI mod menu for PC (XBOX) and PS5.')
  }, [language, value])

  return <Locale.Provider value={value}>{children}</Locale.Provider>
}

export function LanguageSelect() {
  const { language, setLanguage, tx } = useLocale()
  return (
    <label className="lang-select" title={languages[language]}>
      <SiteIcon name="globe" size={17} /> {language.toUpperCase()}
      <select value={language} aria-label={tx('Language')} onChange={event => {
        const next = event.target.value
        startTransition(() => setLanguage(next))
        try { localStorage.setItem(storageKey, next) } catch { /* use for this visit */ }
      }}>
        {Object.entries(languages).map(([code, name]) =>
          <option key={code} value={code} lang={code}>{name}</option>)}
      </select>
    </label>
  )
}
