import { useLocale } from '../Locale.jsx'
import MenuIcon from '../ui/MenuIcon.jsx'
import FeatureShots from './FeatureShots.jsx'
import './ufo.css'

const image = name => import.meta.env.BASE_URL + 'ui/ufo/' + name + '.webp'
const shots = [
  { id: 'field', label: 'Hover' },
  { id: 'flyby', label: 'Flyby' },
].map(shot => ({
  ...shot, thumbnail: <img src={image(shot.id)} alt="" loading="lazy" draggable={false} />,
}))

function SaucerScene() {
  return (
    <div className="ufo-stage" aria-hidden="true">
      <div className="ufo-field">
        <img src={image('field')} alt="" loading="lazy" decoding="async" />
        {/* Both front views have the same framing. Keep the beam aligned with the emitter. */}
        <img className="ufo-beam" src={image('beam')} alt="" loading="lazy" decoding="async" />
        <i className="ufo-lamp" /><i className="ufo-lamp" />
        <i className="ufo-ring" /><i className="ufo-ring" /><i className="ufo-ring" />
      </div>
      <div className="ufo-flyby">
        <div className="ufo-stars" />
        <div className="ufo-ship">
          <img src={image('flyby')} alt="" loading="lazy" decoding="async" />
          <i className="ufo-engine" /><i className="ufo-engine" />
        </div>
      </div>
    </div>
  )
}

export default function Ufo() {
  const { tx } = useLocale()

  return (
    <FeatureShots name="ufo" stage={<SaucerScene />} shots={shots}>
      <span className="sc-kicker">
        <MenuIcon category="Vehicles" size={20} /> {tx('Vehicles')} › {tx('Driving')} › {tx('Fly UFO')}
      </span>
      <h3 className="sc-title">{tx('UFO sighting.')} <strong>{tx('That’s you.')}</strong></h3>
      <p className="sc-text">{tx('Hover over the fields, then dive between the towers of Vice City. Your saucer handles like a helicopter.')}</p>
    </FeatureShots>
  )
}
