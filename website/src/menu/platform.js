// Differences between the v0.8.0 PS5 tables and PC-VERSION/src/vehicles_pc.inc.
export const PC_CATEGORIES = ['Player', 'Weapons', 'Money', 'Vehicles', 'Model Changer', 'Bodyguards', 'World', 'Missions']

export const PC_QUICK_AIRCRAFT = { t: 'Quick: Buzzard', veh: 'buzzard' }

export function pcVehicles(items, commercial, name = (item) => item, voyager = 'voyager') {
  const available = items.filter(item => !['annihilator', 'jetmax'].includes(name(item).toLowerCase()))
  if (commercial) available.push(voyager)
  return available
}
