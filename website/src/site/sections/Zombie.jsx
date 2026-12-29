import { useLocale } from '../Locale.jsx'
import MenuIcon from '../ui/MenuIcon.jsx'
import FeatureShots from './FeatureShots.jsx'
import './zombie.css'

const walker = import.meta.env.BASE_URL + 'ui/zombie/walker.webp'
const portrait = <img src={walker} width="864" height="1152" alt="" loading="lazy" decoding="async" draggable={false} />
const shots = [
  { id: 'solo', label: 'Solo', thumbnail: portrait },
  { id: 'horde', label: 'Horde', thumbnail: <>{portrait}{portrait}{portrait}</> },
]

function Outbreak() {
  return (
    <div className="zombie-stage" aria-hidden="true">
      <div className="zombie-bay" />
      <div className="zombie-horde">
        {portrait}{portrait}{portrait}{portrait}{portrait}{portrait}
      </div>
      <div className="zombie-mist" />
      <div className="zombie-closeup">
        <div className="zombie-walker">
          {portrait}
          <i /><i />
        </div>
      </div>
      <div className="zombie-embers" />
    </div>
  )
}

export default function Zombie() {
  const { tx } = useLocale()
  return (
    <FeatureShots name="zombie" stage={<Outbreak />} shots={shots}>
      <span className="sc-kicker">
        <MenuIcon category="World" size={20} /> {tx('World')} › {tx('Zombie mode')}
      </span>
      <h3 className="sc-title">{tx('They’re here.')} <strong>{tx('Run!')}</strong></h3>
      <p className="sc-text">{tx('Some crawl. Others rush you. Set the spawn speed and difficulty for up to 16 zombies.')}</p>
    </FeatureShots>
  )
}
