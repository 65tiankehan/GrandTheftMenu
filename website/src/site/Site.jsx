// The GrandTheftMenu website: one page, sections in reading order, the live menu docked in the
// hero (and floating above everything once undocked).
import { useEffect } from 'react'
import { LiveMenuProvider } from './live/LiveMenu.jsx'
import { PlatformProvider } from './Platform.jsx'
import { LocaleProvider } from './Locale.jsx'
import PlatformEntry from './PlatformEntry.jsx'
import MusicPlayer from './ui/MusicPlayer.jsx'
import Toaster from './ui/Toaster.jsx'
import RatePrompt from './ui/RatePrompt.jsx'
import Nav from './sections/Nav.jsx'
import Hero from './sections/Hero.jsx'
import Features from './sections/Features.jsx'
import Showcase from './sections/Showcase.jsx'
import Download from './sections/Download.jsx'
import Install from './sections/Install.jsx'
import Controls from './sections/Controls.jsx'
import Changelog from './sections/Changelog.jsx'
import Stats from './sections/Stats.jsx'
import Contact from './sections/Contact.jsx'
import Credits from './sections/Credits.jsx'
import Footer from './sections/Footer.jsx'

// The reading progress bar and the light that follows the pointer, as CSS variables on <html>.
function usePageEffects() {
  useEffect(() => {
    const root = document.documentElement
    let raf = 0
    let px = -999
    let py = -999
    const paint = () => {
      raf = 0
      const max = root.scrollHeight - window.innerHeight
      root.style.setProperty('--progress', max > 0 ? (window.scrollY / max).toFixed(4) : '0')
      root.style.setProperty('--spot-x', `${px}px`)
      root.style.setProperty('--spot-y', `${py}px`)
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(paint)
    }
    const onMove = (e) => {
      px = e.clientX
      py = e.clientY
      schedule()
    }
    paint()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])
}

function SiteContent() {
  usePageEffects()
  // The initial fragment can be resolved before React has mounted its section.
  useEffect(() => {
    const hash = location.hash
    const target = document.getElementById(hash.slice(1))
    if (!target || window.scrollY) return
    let cancelled = false
    document.fonts.ready.then(() => {
      if (!cancelled && location.hash === hash && !window.scrollY) {
        target.scrollIntoView({ behavior: 'instant' })
      }
    })
    return () => { cancelled = true }
  }, [])
  return (
    <LiveMenuProvider>
      <div className="site-bg" aria-hidden="true" />
      <div className="site-spotlight" aria-hidden="true" />
      <div className="site-grain" aria-hidden="true" />
      <div className="site-progress" aria-hidden="true" />
      <Nav />
      <main id="top" className="relative z-[2]">
        <Hero />
        <Features />
        <Showcase />
        <Download />
        <Install />
        <Controls />
        <Changelog />
        <Stats />
        <Contact />
        <Credits />
      </main>
      <Footer />
      <Toaster />
      <RatePrompt />
    </LiveMenuProvider>
  )
}

export default function Site() {
  return (
    <PlatformProvider>
      <LocaleProvider>
        <PlatformEntry><SiteContent /></PlatformEntry>
        <MusicPlayer />
      </LocaleProvider>
    </PlatformProvider>
  )
}
