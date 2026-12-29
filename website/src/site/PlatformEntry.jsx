import { Fragment, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { usePlatform } from './Platform.jsx'
import { LanguageSelect, useLocale } from './Locale.jsx'
import { renderInline } from './ui/Md.jsx'
import { SiteIcon } from './ui/icons.jsx'
import { CocktailSpill, MandyWink } from './PortraitEffects.jsx'
import { GAME, PC } from './content/links.js'
import './platform-entry.css'

const assets = import.meta.env.BASE_URL + 'ui/'
const choices = [
  { id: 'ps5', icon: 'playstation', name: 'PS5', detail: 'PlayStation 5 - Jailbreak needed',
    patch: 'v' + GAME.versions.map(v => v.replace(/^0+/, '')).join(' / '), portrait: 'lucia' },
  { id: 'pc', icon: 'xbox', name: 'Xbox / PC',
    detail: 'Windows - ' + PC.runners,
    patch: 'v' + PC.version, portrait: 'mandy' },
]

// Both paths start at bottom centre and wind in opposite directions, in card coordinates.
const outlines = {
  lucia: `M212.5 409 H20 Q1 409 1 390 V139 Q1 120 20 120
    H111 Q109 102 121 88 L125 72 Q129 62 138 54 L131 42 L140 41
    Q145 14 181 8 Q197 8 212 20 Q232 28 235 54 Q236 67 225 73
    Q222 99 213 112 L198 117 L198 120 H285 L277 109
    Q299 100 329 107 L321 120 H405 Q424 120 424 139 V390 Q424 409 405 409 Z`,
  mandy: `M212.5 409 H405 Q424 409 424 390 V139 Q424 120 405 120
    H266 Q270 111 262 96 Q267 85 260 70 Q264 52 249 31
    Q234 0 211 2 Q178 0 170 48 Q165 68 173 85 Q164 101 163 111
    Q148 113 142 120 H20 Q1 120 1 139 V390 Q1 409 20 409 Z`,
}

function CardLightning({ portrait }) {
  const id = useId()
  const contour = useRef(null)
  const spark = useRef(null)
  const outline = outlines[portrait]

  // Sample once in viewBox units. CSS moves the jagged filament alongside the smooth core.
  useLayoutEffect(() => {
    const path = contour.current
    const length = path.getTotalLength()
    const points = []
    for (let distance = 0; distance < length; distance += 5) {
      const { x, y } = path.getPointAtLength(distance)
      const offset = 3 * Math.sin(distance * .19) + 1.8 * Math.sin(distance * .53)
      points.push(`${(x + offset).toFixed(1)},${(y - offset).toFixed(1)}`)
    }
    spark.current.setAttribute('points', points.join(' '))
  }, [outline])

  return (
    <svg className="edition-bolt" viewBox="0 0 425 410" aria-hidden="true">
      <defs>
        <path ref={contour} id={id} pathLength="1000" d={outline} />
      </defs>
      <use href={'#' + id} className="bolt-halo" strokeDasharray="175 825" />
      <use href={'#' + id} className="bolt-trail" strokeDasharray="125 875" />
      <polygon ref={spark} className="bolt-spark" pathLength="1000" strokeDasharray="92 908" />
      <use href={'#' + id} className="bolt-core" strokeDasharray="72 928" />
      <use href={'#' + id} className="bolt-tip" strokeDasharray="12 988" />
    </svg>
  )
}

function EditionCard({ choice, selected, onChoose }) {
  const { id, icon, name, detail, patch, portrait } = choice
  const portraitUrl = assets + portrait + '.webp'
  const surface = useRef(null)
  const [hovering, setHovering] = useState(false)

  function trackPointer(event) {
    if (event.pointerType === 'touch' || selected || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const box = event.currentTarget.getBoundingClientRect()
    const x = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width))
    const y = Math.max(0, Math.min(1, (event.clientY - box.top) / box.height))
    const style = surface.current.style
    style.setProperty('--tilt-x', (0.5 - y) * 7 + 'deg')
    style.setProperty('--tilt-y', (x - 0.5) * 9 + 'deg')
    style.setProperty('--drift', (0.5 - x) * 4 + '%')
    style.setProperty('--shadow-x', (0.5 - x) * 11 + 'cqw')
    style.setProperty('--shadow-y', (1 - y) * 6 + 'cqw')
    style.setProperty('--light-x', x * 100 + '%')
    style.setProperty('--light-y', Math.max(0, (y - .293) / .707) * 100 + '%')
  }

  return (
    <button className={'entry-option ' + id} type="button" aria-disabled={Boolean(selected)}
      data-chosen={selected === id} onClick={() => onChoose(id)}
      onPointerEnter={event => {
        if (event.pointerType !== 'touch' && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
          setHovering(true)
        }
      }}
      onPointerMove={trackPointer} onPointerLeave={() => {
        setHovering(false)
        surface.current.removeAttribute('style')
      }}>
      <span className="edition-surface" ref={surface}>
        <span className="edition-scenery" aria-hidden="true" />
        <span className="edition-scene" aria-hidden="true">
          <img className="edition-portrait" src={portraitUrl} alt="" draggable="false" />
          {hovering && (portrait === 'lucia' ? <CocktailSpill /> : <>
            <span className="mandy-squint" style={{ backgroundImage: `url("${portraitUrl}")` }} />
            <MandyWink />
          </>)}
          <span className="edition-light" />
        </span>
        <CardLightning portrait={portrait} />
        <span className="edition-control">
          <SiteIcon name={icon} size={38} />
          <span className="edition-label">
            <b>{name}<span className="edition-patch">{patch}</span></b>
            <small>{detail}</small>
            <span className="edition-tip" aria-hidden="true">{detail}</span>
          </span>
          <span className="edition-arrow"><SiteIcon name="arrowRight" size={21} /></span>
        </span>
      </span>
    </button>
  )
}

export default function PlatformEntry({ children }) {
  const { select } = usePlatform()
  const { tx } = useLocale()
  const [entered, setEntered] = useState(() => ['pc', 'ps5'].includes(new URLSearchParams(location.search).get('platform')) || Boolean(location.hash))
  const [selected, setSelected] = useState(null)
  const [replay, setReplay] = useState(0)
  const dialog = useRef(null)
  const timer = useRef(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])
  useLayoutEffect(() => {
    if (entered) return
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [entered])

  function choose(id) {
    if (timer.current !== null) return
    setSelected(id)
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 360
    timer.current = window.setTimeout(() => {
      select(id)
      setEntered(true)
    }, delay)
  }

  if (entered) return children

  return (
    <dialog ref={dialog} className="platform-entry" aria-labelledby="entry-heading"
      onCancel={event => event.preventDefault()}>
      <div className="entry-content" key={replay}>
        <div className="entry-brand">
          {tx('Welcome to **Leonida**').split(' ').map((word, index) => (
            <Fragment key={index}>{index > 0 && ' '}<span>{renderInline(word)}</span></Fragment>
          ))}
        </div>
        <h1 id="entry-heading">{tx('Choose your platform')}</h1>
        <div className="entry-options" data-selecting={Boolean(selected)}>
          {choices.map(choice => <EditionCard key={choice.id} choice={choice} selected={selected} onChoose={choose} />)}
        </div>
        <p className="entry-motto">
          <span>{tx("Don't Get Powerful")}</span> <span>{tx('Be Powerful!')}</span>
        </p>
      </div>
      <div className="entry-tools">
        <div className="entry-wanted" aria-hidden="true">
          <span /><span /><span /><span /><span />
        </div>
        <LanguageSelect />
      </div>
      <button type="button" className="entry-logo" disabled={Boolean(selected)}
        aria-label={tx('Replay intro animation')} onClick={() => setReplay(count => count + 1)}>
        <img key={replay} src={assets + 'entry-logo.webp'} alt="" draggable="false" />
      </button>
    </dialog>
  )
}
