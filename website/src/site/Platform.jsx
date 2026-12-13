import { useLocale } from './Locale.jsx'
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { edition } from './content/preview.js'
import { SiteIcon } from './ui/icons.jsx'

const PlatformContext = createContext(null)
const editions = { pc: edition(true), ps5: edition(false) }
const fromUrl = () => new URLSearchParams(location.search).get('platform') === 'pc' ? 'pc' : 'ps5'

export function PlatformProvider({ children }) {
  const [platform, setPlatform] = useState(fromUrl)
  const anchor = useRef(null)
  useEffect(() => {
    const sync = () => setPlatform(fromUrl())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  function select(next) {
    if (next === platform) return
    // Highlights and the grid have different heights. Keep the current section in view.
    const section = [...document.querySelectorAll('main > section')].find(el => el.getBoundingClientRect().bottom > 95)
    if (section) anchor.current = { section, top: section.getBoundingClientRect().top }
    const url = new URL(location.href)
    url.searchParams.set('platform', next)
    history.replaceState(history.state, '', url)
    setPlatform(next)
  }

  useLayoutEffect(() => {
    if (!anchor.current) return
    const { section, top } = anchor.current
    anchor.current = null
    const rect = section.getBoundingClientRect()
    window.scrollBy({ top: rect.top - Math.max(top, 95 - rect.height + 160), behavior: 'instant' })
  }, [platform])

  return <PlatformContext.Provider value={{ ...editions[platform], select }}>{children}</PlatformContext.Provider>
}

export const usePlatform = () => useContext(PlatformContext)

export function PlatformSwitch() {
  const { tx } = useLocale()
  const { pc, select } = usePlatform()
  return (
    <div role="group" aria-label={tx("Platform")} className="platform-switch">
      <button type="button" aria-pressed={!pc} onClick={() => select('ps5')}>
        <SiteIcon name="playstation" size={20} /> PS5
      </button>
      <button type="button" aria-pressed={pc} onClick={() => select('pc')}>
        <SiteIcon name="monitor" size={19} /> PC<span>Windows</span>
      </button>
    </div>
  )
}
