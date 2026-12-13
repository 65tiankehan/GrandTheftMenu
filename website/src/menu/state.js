// The menu's state, what changes it, and the model the panel draws. This is a port of
// menu/src/menu_ui.cpp: BuildModel, Describe, ActionPrompt, the page stack and the key handling,
// over the tables generated into menuData.js.
import { PAGES, PREVIEWS, ROOTS, PC_PAGES, MODEL_PICTURES, GUARD_PICTURES, ITEM_PICTURES } from './menuData.js'
import { PC_CATEGORIES, PC_QUICK_AIRCRAFT, pcVehicles } from './platform.js'
import { KEY_ROWS, DEFAULT_COMBO, PAD_INDEX, comboText } from './keyRows.js'
import { LANGUAGES, describe, tr, trParts } from './lang.js'
import { iconFor } from './iconRules.js'
import { ICON } from './iconEnum.js'

export const NOTE_MS = 3000  // a notification replaces the path in the header for 3 s

// Rows the arrow keys skip over (menu_ui.cpp Passive).
const PASSIVE = new Set(['section', 'keys'])

const top = (state) => state.stack[state.stack.length - 1]

const pcRoots = ROOTS.filter(root => PC_CATEGORIES.includes(root.t))
const pcSpawner = {
  ...PAGES.spawner,
  rows: PAGES.spawner.rows.map(row => row.veh === 'annihilator' ? { ...row, ...PC_QUICK_AIRCRAFT } : row),
}

const pcPages = Object.fromEntries(['veh_air', 'veh_boats', 'veh_commercialutility'].map(id => {
  const page = PAGES[id]
  const rows = pcVehicles(page.rows, id === 'veh_commercialutility', row => row.veh,
    { k: 'spawn', t: 'voyager', veh: 'voyager' })
  return [id, { ...page, rows }]
}))

export function menuPage(pc, id) {
  if (!pc) return PAGES[id]
  if (id === 'spawner') return pcSpawner
  return PC_PAGES[id] || pcPages[id] || PAGES[id]
}

const pcDescriptions = {
  'Animal jump': 'Choose a normal jump, clear fences or jump very high.',
  'Underwater vision': 'Choose how the world looks when diving as an animal.',
  'Arrest button': 'Choose a controller button for the arrest action.',
  'Jump height': 'Choose one of 15 jump heights from 2 to 130 metres.',
}

export function menuDescription(pc, lang, page, label) {
  if (label === 'Change menu buttons') return lang === 'de'
    ? 'Wähle zwei bis vier Tasten und speichere die Kombination für diese Vorschau.'
    : 'Choose two to four buttons and save the combination for this preview.'
  return (pc && pcDescriptions[label]) || describe(lang, page, label)
}

export function initialState(lang = 'de', pc = false) {
  const page = ROOTS[0].p
  return {
    open: true,
    combo: DEFAULT_COMBO,
    pc,
    roots: pc ? pcRoots : ROOTS,
    lang,
    cat: 0,
    stack: [{ page, selected: 0, keysOpen: {} }],
    vals: {},
    note: null,
    surge: 0,        // bumped on every action: the lightning flares up for a moment
  }
}

// --- the rows of a page ---------------------------------------------------------------------------

function makeRow(state, pageId, page, raw, index, inner) {
  const id = `${pageId}/${index}${inner ? 'i' : ''}`
  const saved = state.vals[id] || {}
  const row = {
    id,
    k: raw.k,
    raw,
    inner,
    page: pageId,
    label: raw.t,                       // English, the key for translation and explanations
    text: trParts(state.lang, raw.t),   // what is shown
  }
  // Model names come from the game's tables in lower case; BuildModel capitalises them.
  if (row.text && row.text[0] >= 'a' && row.text[0] <= 'z') {
    row.text = row.text[0].toUpperCase() + row.text.slice(1)
  }
  if (raw.k === 'keys') row.keys = comboText(state.combo)
  if (raw.k === 'toggle' || raw.k === 'fold') row.on = saved.on ?? !!raw.on
  if (raw.k === 'int') {
    row.val = saved.v ?? raw.v ?? raw.min
    row.min = raw.min
    row.max = raw.max
    row.step = raw.step || 1
    // Wanted level is drawn as stars, a wide range as a slider, anything else as a number.
    const wanted = /wanted/i.test(raw.t) && raw.min === 0 && raw.max > 0 && raw.max <= 6
    row.style = wanted ? 'stars' : raw.max - raw.min >= 10 ? 'slider' : 'plain'
  }
  if (raw.k === 'list') {
    row.idx = raw.lang ? LANGUAGES.findIndex(l => l.code === state.lang) : saved.i ?? raw.v ?? 0
    row.options = raw.o || []
    row.value = tr(state.lang, row.options[row.idx] || '')
  }
  if (raw.k === 'spawn') {
    row.value = tr(state.lang, 'SPAWN')
    row.preview = PREVIEWS[raw.veh] || { title: row.text, sub: '', line: '', bars: [] }
  }
  if (raw.preset) row.preview = { ...row.preview, title: raw.t }
  const guard = pageId === 'gtm_bodyguards_items'
  const model = guard && raw.t === 'Model' ? GUARD_PICTURES[row.idx] : MODEL_PICTURES[raw.model]
  const item = raw.ic === 'crosshair' ? raw.t : guard && raw.t === 'Weapon' ? row.value : null
  if (model) {
    row.preview = { title: guard ? row.value : row.text, sub: trParts(state.lang, page.t), folder: 'peds', img: model + '.webp' }
  } else if (item && ITEM_PICTURES[item]) {
    row.preview = { title: item, sub: trParts(state.lang, page.t), folder: 'weapons', img: 'weapon_' + ITEM_PICTURES[item] + '.webp' }
  }
  if (raw.k === 'toggle') row.value = tr(state.lang, row.on ? 'On' : 'Off')
  if (raw.k === 'section') {
    row.icon = ICON.NONE
  } else if (raw.ic) {
    row.icon = ICON[raw.ic.toUpperCase()] ?? ICON.NONE  // weapon and model rows name their icon
  } else {
    // A vehicle class page gives all its rows the class's icon (menu_ui.cpp catIcon).
    row.icon = page.icon ? iconFor(page.icon) : iconFor(raw.t)
  }
  // Which group of explanations the row belongs to. menu_ui.cpp marks the rows that are not
  // explained by their page: a vehicle, a weapon and a model each have one line for all of them.
  row.descPage = raw.veh ? '@vehicle'
    : raw.ic === 'crosshair' ? '@weapon'
      : raw.ic === 'user' ? '@model'
        : page.t
  // "Quick: Zorrusso" is explained like the vehicle itself (Describe strips the prefix).
  row.descLabel = raw.t.startsWith('Quick: ') ? raw.t.slice(7) : raw.t
  row.hasKeys = !!KEY_ROWS[raw.t]
  return row
}

// The rows a page shows: an open fold adds the rows of the page it points at, moved in a little,
// and a row with buttons adds them under itself while they are unfolded.
export function visibleRows(state, pageId) {
  const page = menuPage(state.pc, pageId)
  if (!page) return []
  const keysOpen = top(state).keysOpen
  const out = []
  page.rows.forEach((raw, index) => {
    if (pageId === 'vehicle_items' && raw.k === 'section' && !out[0]?.on) return
    const row = makeRow(state, pageId, page, raw, index, false)
    out.push(row)
    if (raw.k === 'fold' && row.on && PAGES[raw.p]) {
      const inner = menuPage(state.pc, raw.p)
      inner.rows.forEach((childRaw, childIndex) => {
        out.push(makeRow(state, raw.p, inner, childRaw, childIndex, true))
      })
    }
    if (row.hasKeys && keysOpen[row.id]) {
      KEY_ROWS[raw.t].forEach(([what, keys], k) => {
        out.push({
          id: `${row.id}k${k}`, k: 'keys', inner: row.inner, page: pageId,
          label: what, text: tr(state.lang, what), keys: keys === '{COMBO}' ? comboText(state.combo) : keys, raw: { k: 'keys', t: what },
        })
      })
    }
  })
  return out
}

function firstSelectable(rows) {
  const i = rows.findIndex((r) => !PASSIVE.has(r.k))
  return i < 0 ? 0 : i
}

function step(rows, from, dir) {
  if (!rows.some((r) => !PASSIVE.has(r.k))) return from
  let i = from
  for (let n = 0; n < rows.length; n += 1) {
    i = (i + dir + rows.length) % rows.length
    if (!PASSIVE.has(rows[i].k)) return i
  }
  return from
}

export function letterGroups(rows) {
  const letters = []
  for (const row of rows) {
    if (PASSIVE.has(row.k)) continue
    const ch = row.text.charAt(0).toUpperCase()
    if (!letters.length || letters[letters.length - 1] !== ch) letters.push(ch)
  }
  return letters
}

// --- what the keys and the mouse do -----------------------------------------------------------------

const withTop = (state, patch) => ({
  ...state,
  stack: [...state.stack.slice(0, -1), { ...top(state), ...patch }],
})

const setVal = (state, id, patch) => ({
  ...state,
  vals: { ...state.vals, [id]: { ...(state.vals[id] || {}), ...patch } },
})

function note(state, title, sub, now) {
  return { ...state, surge: state.surge + 1, note: { title, sub, until: (now || Date.now()) + NOTE_MS } }
}

function openPage(state, pageId, keepStack) {
  const probe = { ...state, stack: [...(keepStack || []), { page: pageId, selected: 0, keysOpen: {} }] }
  const selected = firstSelectable(visibleRows(probe, pageId))
  return { ...state, note: null, stack: [...(keepStack || []), { page: pageId, selected, keysOpen: {} }] }
}

function openCategory(state, cat) {
  return { ...openPage(state, state.roots[cat].p, []), cat }
}

export function reducer(state, action) {
  if (action.type === 'language') return { ...state, lang: action.lang }
  if (action.type === 'platform') return initialState(action.lang, action.pc)
  if (state.editCombo) {
    if (action.type === 'back' || action.type === 'cancelCombo') return { ...state, editCombo: false }
    if (action.type === 'setCombo') {
      const combo = Object.keys(PAD_INDEX).filter(k => action.buttons.includes(k))
      if (combo.length >= 2 && combo.length <= 4) return { ...state, combo, editCombo: false }
    }
    if (action.type !== 'expire' && action.type !== 'selectCategory') return state
    if (action.type === 'selectCategory') state = { ...state, editCombo: false }
  }
  if (!state.open && action.type !== 'toggleOpen' && action.type !== 'expire') return state
  const level = top(state)
  const rows = action.type === 'expire' ? null : visibleRows(state, level.page)
  const row = rows ? rows[level.selected] : null
  const de = state.lang === 'de'

  switch (action.type) {
    case 'move':
      return withTop(state, { selected: step(rows, level.selected, action.dir) })

    case 'select':
      return withTop(state, { selected: action.index })

    case 'adjust': {
      // The keys change the selected row; a click on a chevron names its row with `index`.
      const target = action.index === undefined ? row : rows[action.index]
      if (!target) return state
      const moved = action.index === undefined ? state : withTop(state, { selected: action.index })
      if (target.k === 'int') {
        const v = Math.max(target.min, Math.min(target.max, target.val + target.step * action.dir))
        return setVal(moved, target.id, { v })
      }
      if (target.k === 'list' && target.options.length) {
        const i = (target.idx + action.dir + target.options.length) % target.options.length
        const next = setVal(moved, target.id, { i })
        // "Language" switches the whole menu over, as Lang::Select does.
        if (!target.raw.lang) return next
        return { ...next, lang: (LANGUAGES[i] && LANGUAGES[i].code) || next.lang }
      }
      return state
    }

    case 'setValue': {  // dragging a slider with the mouse
      const target = rows[action.index]
      if (!target || target.k !== 'int') return state
      const span = target.max - target.min
      const raw = target.min + span * Math.max(0, Math.min(1, action.t))
      const v = Math.max(target.min, Math.min(target.max, Math.round(raw / target.step) * target.step))
      return withTop(setVal(state, target.id, { v }), { selected: action.index })
    }

    case 'activate': {
      if (!row) return state
      switch (row.k) {
        case 'toggle': {
          const on = !row.on
          return note(setVal(state, row.id, { on }), row.text,
            tr(state.lang, on ? 'Enabled' : 'Disabled'), action.now)
        }
        case 'action':
          if (row.label === 'Change menu buttons') return { ...state, editCombo: true }
          if (row.label === 'Default menu buttons') return { ...state, combo: DEFAULT_COMBO }
          return note(state, row.text, tr(state.lang, 'Done'), action.now)
        case 'spawn':
          return note(state, row.text, tr(state.lang, 'Done'), action.now)
        case 'submenu':
          return row.raw.p && PAGES[row.raw.p] ? openPage(state, row.raw.p, state.stack) : state
        case 'fold':
          return setVal(state, row.id, { on: !row.on })
        case 'int':
        case 'list':
          return reducer(state, { type: 'adjust', dir: 1 })
        default:
          return state  // an information row does nothing
      }
    }

    case 'more': {  // d-pad right: open a fold, or show a row's buttons
      if (!row) return state
      if (row.k === 'int' || row.k === 'list') {
        return reducer(state, { type: 'adjust', dir: 1 })
      }
      if (row.k === 'fold') return setVal(state, row.id, { on: !row.on })
      if (row.hasKeys) {
        return withTop(state, { keysOpen: { ...level.keysOpen, [row.id]: !level.keysOpen[row.id] } })
      }
      return state
    }

    case 'back':
      if (state.stack.length > 1) return { ...state, note: null, stack: state.stack.slice(0, -1) }
      return { ...state, open: false }

    case 'category':
      return openCategory(state, (state.cat + action.dir + state.roots.length) % state.roots.length)

    case 'selectCategory':
      return !state.roots[action.index] || action.index === state.cat ? state : openCategory(state, action.index)

    case 'letter': {  // L2 / R2: jump to the next first letter
      const current = row ? row.text.charAt(0).toUpperCase() : ''
      let i = level.selected
      for (let n = 0; n < rows.length; n += 1) {
        i = (i + action.dir + rows.length) % rows.length
        if (PASSIVE.has(rows[i].k)) continue
        if (rows[i].text.charAt(0).toUpperCase() !== current) return withTop(state, { selected: i })
      }
      return state
    }

    case 'jumpToLetter': {  // clicking a letter of the A-Z strip
      const want = action.letter.toUpperCase()
      const i = rows.findIndex((r) => !PASSIVE.has(r.k) && r.text.charAt(0).toUpperCase() === want)
      return i < 0 ? state : withTop(state, { selected: i })
    }

    case 'toggleOpen':
      return { ...state, open: !state.open }

    case 'expire':
      return state.note && action.now >= state.note.until ? { ...state, note: null } : state

    default:
      return state
  }
}

// --- the model the panel draws (BuildModel) -------------------------------------------------------

const BAR_WORDS = { Speed: 'Tempo', Acceleration: 'Beschleunigung', Braking: 'Bremsen', Handling: 'Fahrverhalten' }

function actionPrompt(row, lang) {
  switch (row.k) {
    case 'toggle': return tr(lang, 'TOGGLE')
    case 'submenu': return tr(lang, 'OPEN')
    case 'spawn': return tr(lang, 'SPAWN')
    case 'action': return tr(lang, 'SELECT')
    default: return ''   // an information row, or one that only takes left / right
  }
}

export function buildModel(state) {
  const { lang } = state
  const level = top(state)
  const page = PAGES[level.page]
  const depth = state.stack.length - 1
  const rows = visibleRows(state, level.page)
  const selected = Math.min(level.selected, Math.max(0, rows.length - 1))
  const row = rows[selected]

  // The path in the header: "GTM" on a category page, "GTM > parent" below it.
  const parent = depth >= 1 ? PAGES[state.stack[state.stack.length - 2].page] : null
  const subtitle = parent ? `GTM  >  ${trParts(lang, parent.t)}` : 'GTM'

  let selPos = 0
  let selTotal = 0
  rows.forEach((r, i) => {
    if (PASSIVE.has(r.k)) return
    selTotal += 1
    if (i <= selected) selPos = selTotal
  })

  const preview = row?.preview || null
  const bars = preview && preview.bars
    ? preview.bars.map(([label, v]) => ({ label: lang === 'de' ? BAR_WORDS[label] || label : label, v }))
    : []

  const keysOpen = row ? !!level.keysOpen[row.id] : false
  return {
    pc: state.pc,
    pageId: level.page,
    depth,
    title: trParts(lang, page.t),
    subtitle,
    subIsNote: !!state.note,
    noteLine: state.note ? (state.note.sub ? `${state.note.title}: ${state.note.sub}` : state.note.title) : '',
    // The explanation of the selected row, from the language file, keyed by page and label.
    desc: row ? menuDescription(state.pc, lang, row.descPage, row.descLabel) : '',
    rows,
    selected,
    selPos,
    selTotal,
    letterNav: !!page.letterNav,
    letters: page.letterNav ? letterGroups(rows) : [],
    tabs: state.roots.map((root, i) => ({
      id: root.p,
      name: trParts(lang, root.t),
      label: root.t,
      icon: iconFor(root.t),
      active: i === state.cat,
      // the amber dot: something in that category is switched on
      dot: Object.entries(state.vals).some(([id, v]) => v.on && id.startsWith(`${root.p}/`)),
    })),
    empty: tr(lang, 'Nothing here'),
    jump: tr(lang, 'Jump'),
    prompts: {
      back: tr(lang, depth > 0 ? 'BACK' : 'CLOSE'),
      action: row ? actionPrompt(row, lang) : '',
      adjust: row && (row.k === 'int' || row.k === 'list') ? tr(lang, 'ADJUST') : '',
      more: row && row.k === 'fold' ? tr(lang, row.on ? 'FOLD' : 'UNFOLD')
        : row && row.hasKeys ? tr(lang, keysOpen ? 'HIDE' : 'BUTTONS') : '',
      move: tr(lang, 'MOVE'),
    },
    preview,
    bars,
    surge: state.surge,
  }
}

// The rows of a page that is not open, so App can read the FPS settings off "Info & Display".
export function pageRows(state, pageId) {
  return visibleRows({ ...state, stack: [{ page: pageId, selected: 0, keysOpen: {} }] }, pageId)
}
