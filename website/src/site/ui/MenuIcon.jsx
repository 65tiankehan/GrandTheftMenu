// One of the menu's own icons (traced from the game's art) at any size, in any colour.
//   <MenuIcon name="car" size={28} />   names: see ICON_FILE in src/menu/iconEnum.js
//   <MenuIcon category="Vehicles" />    the icon the menu's sidebar uses for that category
import { VectorIcon } from '../../menu/Glyphs.jsx'
import { ICON_FILE } from '../../menu/iconEnum.js'
import { iconFor } from '../../menu/iconRules.js'

export default function MenuIcon({ name, category, size = 24, color = 'currentColor', variant = 1, className = '', style }) {
  const file = category ? ICON_FILE[iconFor(category)] : name
  if (!file) return null
  return <VectorIcon id={`${file}-${variant}`} w={size} h={size} color={color} className={className} style={style} />
}
