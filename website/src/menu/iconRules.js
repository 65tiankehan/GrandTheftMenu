// Which icon a row gets: a port of IconFor() in menu/src/menu_ui.cpp. The first keyword that
// appears anywhere in the English label wins, so the order of this list matters.
import { ICON } from './iconEnum.js'

const RULES = [
  ['on map', 'SIREN'], ['police range', 'COMPASS'], ['language', 'GLOBE'],
  ['change menu buttons', 'GEAR'], ['default menu buttons', 'FLIP'], ['character', 'USER'],
  ['movement', 'SPRINT'], ['appearance', 'SHIRT'], ['protection', 'SHIELD'], ['driving', 'CAR'],
  ['never wanted', 'STAR_OFF'], ['wanted', 'STAR'], ['police', 'SIREN'], ['god mode', 'SHIELD'],
  ['godmode', 'SHIELD'], ['armor', 'SHIELD'], ['bodyguard', 'SHIELD'], ['hair', 'USER'],
  ['heal', 'HEART'], ['health', 'HEART'], ['stamina', 'STAMINA'], ['run', 'SPRINT'],
  ['sprint', 'SPRINT'], ['jump', 'JUMP'], ['infinite', 'INFINITY'], ['unlimited', 'INFINITY'],
  ['ammo', 'AMMO'], ['weapon', 'CROSSHAIR'], ['money', 'CASH'], ['cash', 'CASH'],
  ['repair', 'WRENCH'], ['fix', 'WRENCH'], ['boost', 'NITRO'], ['flip', 'FLIP'],
  ['teleport', 'PIN'], ['waypoint', 'PIN'], ['no clip', 'NOCLIP'], ['noclip', 'NOCLIP'],
  ['no-clip', 'NOCLIP'], ['invisib', 'EYE_OFF'], ['explo', 'EXPLOSION'], ['fire', 'FLAME'],
  ['parachute', 'PARACHUTE'], ['snow', 'SNOWFLAKE'], ['weather', 'CLOUD'], ['rain', 'CLOUD'],
  ['season', 'SEASON'], ['clock', 'CLOCK'], ['time', 'CLOCK'], ['hour', 'CLOCK'],
  ['night', 'MOON'], ['model', 'SWAP'], ['sun', 'SUN'], ['world', 'GLOBE'], ['player', 'USER'],
  ['outfit', 'SHIRT'], ['cloth', 'SHIRT'], ['supercar', 'SUPERCAR'], ['sport', 'SUPERCAR'],
  ['muscle', 'MUSCLE'], ['suv', 'SUV'], ['offroad', 'OFFROAD'], ['sedan', 'SEDAN'],
  ['bike', 'BIKE'], ['heli', 'AIRCRAFT'], ['plane', 'AIRCRAFT'], ['air', 'AIRCRAFT'],
  ['boat', 'BOAT'], ['emergency', 'SIREN'], ['commercial', 'TRUCK'], ['truck', 'TRUCK'],
  ['warp', 'ARROW_FWD'], ['delete', 'STOP'], ['quick', 'BOLT'], ['spawn', 'CAR'],
  ['vehicle', 'CAR'], ['fps', 'GAUGE'], ['display', 'EYE'], ['hdr', 'EYE'],
  ['position', 'COMPASS'], ['size', 'SLIDERS'], ['patch', 'WRENCH'], ['vice', 'STAR'],
  ['info', 'LIST'], ['setting', 'GEAR'], ['save', 'SAVE'], ['home', 'HOME'], ['title', 'FLAG'],
  ['mission', 'FLAG'], ['chapter', 'FLAG'], ['restore', 'SAVE'], ['bullet', 'CROSSHAIR'],
]

const memo = new Map()

// The game's Has() is a case-insensitive substring test over the English text.
export function iconFor(text) {
  if (!text) return ICON.NONE
  const hit = memo.get(text)
  if (hit !== undefined) return hit
  const lower = text.toLowerCase()
  let found = ICON.NONE
  for (const [key, name] of RULES) {
    if (lower.includes(key)) {
      found = ICON[name]
      break
    }
  }
  memo.set(text, found)
  return found
}
