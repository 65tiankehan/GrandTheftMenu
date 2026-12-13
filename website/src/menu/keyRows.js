// The buttons of a function, shown under its row on d-pad right: a port of kKeyRows in
// menu/src/menu_ui.cpp. {NAME} is a controller button, @text@ is a word that gets translated.
export const PAD_INDEX = { L3: 10, R3: 11, L1: 4, R1: 5, L2: 6, R2: 7, TRIANGLE: 3, SQUARE: 2, TOUCH: 17 }
export const DEFAULT_COMBO = ['L3', 'R3', 'L1', 'R1']
export const comboText = buttons => buttons.map(key => `{${key}}`).join(' + ')

export const KEY_ROWS = {
  'First person': [['Switch view', '{R3} + {RIGHT} @D-pad right@']],
  Freecam: [
    ['Switch on / off', '{R3} + {LEFT} @D-pad left@'],
    ['Move', '{LS}'],
    ['Look around', '{RS}'],
    ['Down / up', '{L1} {R1}'],
    ['Slower / faster', '{L2} {R2}'],
    ['Double / half speed', '{UP} {DOWN}'],
  ],
  'Gyro aim': [['Aim by tilting', '@hold@ {L2}']],
  'No clothing': [['Clothes off / on', '{DOWN} @D-pad down@ + {R3}']],
  'No clip': [['Move', '{LS}'], ['Down / up', '{L1} {R1}'], ['Faster', '@hold@ {L3}']],
  'Super jump': [['Jump', '{SQUARE}']],
  'Animal control': [
    ['Attack', '{R2}'],
    ['Jump / take off', '{SQUARE}'],
    ['Steer in the air', '{LS}'],
    ['Climb in the air', '@hold@ {SQUARE}'],
    ['Faster in the air', '@hold@ {CROSS}'],
    ['Land / stop the attack', '{CIRCLE}'],
    ['Droppings (birds)', '{L1}'],
    ['Change camera distance', '{R3} ×2'],
  ],
  'Menu controls': [
    ['Open / close the menu', '{COMBO}'],
    ['Change the category', '{L1} {R1}'],
    ['Next letter in long lists', '{L2} {R2}'],
    ['All mods off', '@hold@ {LEFT} @D-pad left@'],
  ],
}

// "{R3} + {RIGHT} @D-pad right@" -> [{key:'R3'}, {text:' + '}, {key:'RIGHT'}, {word:'D-pad right'}]
export function parseKeys(spec) {
  const out = []
  const re = /\{([A-Z0-9]+)\}|@([^@]+)@/g
  let at = 0
  let m = re.exec(spec)
  while (m) {
    if (m.index > at) out.push({ text: spec.slice(at, m.index) })
    out.push(m[1] ? { key: m[1] } : { word: m[2] })
    at = m.index + m[0].length
    m = re.exec(spec)
  }
  if (at < spec.length) out.push({ text: spec.slice(at) })
  return out
}
