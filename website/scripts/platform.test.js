import test from 'node:test'
import assert from 'node:assert/strict'
import { buildModel, initialState, reducer, visibleRows } from '../src/menu/state.js'
import { PAGES, PC_PAGES, ROOTS, PC_ROOTS } from '../src/menu/menuData.js'
import { CATALOGS, CHANGELOG } from '../src/site/content/generated.js'

test('power wheel and menu share state, independent Gore and platform settings', () => {
  for (const pc of [false, true]) {
    let s = initialState('de', pc)
    const send = (type, options = {}) => { s = reducer(s, { type, ...options }) }
    const rows = id => visibleRows(s, id)
    const power = name => rows('power_items').find(r => r.label === name)
    const choose = name => {
      const index = buildModel(s).rows.findIndex(r => r.label === name)
      assert.ok(index >= 0, name)
      send('select', { index })
      send('activate')
    }
    assert.equal(rows('power_items').length, pc ? 24 : 22)
    assert.equal(!!power('Extreme mass'), pc)
    if (pc) {
      assert.equal(power('Mass multiplier').val, 1000)
      assert.equal(power('Power volume %').val, 75)
    }
    choose('Gore mode')
    assert.equal(power('Enable superpowers').on, false)
    choose('Superpowers (exp.)')
    choose('Telekinesis')
    assert.equal(power('Enable superpowers').on, true)
    send('wheel')
    send('activate', { index: 0 })
    assert.equal(power('Telekinesis').on, false)
    assert.equal(power('Heat vision').on, true)
    send('activate', { index: 3 })
    send('back')
    assert.equal(power('Super strength').on, true)
    assert.equal(rows('player_items').find(r => r.label === 'Gore mode').on, true)
    send('category', { dir: -1 })
    if (pc) {
      choose('Hotkeys')
      assert.equal(buildModel(s).title, 'Tastenkürzel')
      choose('Hotkeys enabled')
      assert.equal(buildModel(s).rows[0].on, false)
    }
  }
})

test('the preview wraps within the selected platform and resets on switch', () => {
  let state = initialState('de')
  state = reducer(state, { type: 'category', dir: -1 })
  assert.equal(buildModel(state).title, 'Info & Anzeige')
  state = reducer(state, { type: 'platform', lang: 'en', pc: true })
  assert.equal(buildModel(state).tabs.length, PC_ROOTS.length)
  assert.equal(PC_ROOTS.length, 11)   // without Patches
  assert.equal(ROOTS.length, 12)
  state = reducer(state, { type: 'category', dir: -1 })
  assert.equal(buildModel(state).title, 'Info & Display')
  state = reducer(state, { type: 'category', dir: 1 })
  assert.equal(buildModel(state).title, 'Player')
})

test('PC and PS5 preview lists come from their own vehicle catalogs', () => {
  for (const pc of [true, false]) {
    const state = initialState('en', pc)
    const vehicles = Object.keys(PAGES).filter(id => id.startsWith('veh_') && id !== 'veh_policeservice')
      .flatMap(id => visibleRows(state, id).map(row => row.raw.veh.toLowerCase())).sort()
    assert.equal(vehicles.includes('annihilator'), !pc)
    assert.equal(vehicles.includes('voyager'), pc)
    if (!pc) {
      const catalog = CATALOGS.filter(c => c.path.startsWith('Vehicles / ') && c.path !== 'Vehicles / Police & Service')
        .flatMap(c => c.items).map(s => s.toLowerCase()).sort()
      assert.deepEqual(vehicles, catalog)
    }
    const quick = visibleRows(state, 'spawner').filter(row => row.label.startsWith('Quick: '))
    assert.equal(quick[1].raw.veh, pc ? 'buzzard' : 'annihilator')
  }
  assert.ok(PC_PAGES.vehicle_items.rows[0].p === 'spawner')
})

test('PC-only releases have distinct changelog keys', () => {
  assert.equal(new Set(CHANGELOG.map(v => v.version)).size, CHANGELOG.length)
})

test('current menu includes the police pages and the platform-specific controls', () => {
  for (const pc of [false, true]) {
    const state = initialState('en', pc)
    const rows = id => visibleRows(state, id)
    for (const id of Object.keys(PAGES)) {
      for (const row of rows(id)) {
        if (row.raw.p) assert.ok(rows(row.raw.p).length, id + ' → ' + row.raw.p)
      }
    }
    const model = rows('model_items')
    assert.ok(rows('police_tab_items').some(row => row.raw.p === 'police_items'))
    assert.ok(!model.some(row => /soft swap|^Mode$/i.test(row.label)))
    assert.ok(model.some(row => row.label === 'Animal jump'))
    assert.ok(!rows('police_items').some(row => row.label === 'Arrest button'))
    assert.equal(rows('movement_items').find(row => row.label === 'Jump height').max, 15)
    assert.equal(rows('gtm_bodyguards_items').find(row => row.label === 'Count').max, 7)
    assert.ok(rows('gtm_bodyguards_items').find(row => row.label === 'Defend me').on)
    assert.equal(rows('veh_policeservice').length, 22)
    assert.equal(rows('tcm_screen_items100').length, 96)
    assert.equal(rows('tcm_camera_items100').length, 73)
    assert.ok(rows('k_peds_0')[0].preview.img)
  }
})

