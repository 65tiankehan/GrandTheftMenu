import test from 'node:test'
import assert from 'node:assert/strict'
import { buildModel, initialState, reducer, visibleRows } from '../src/menu/state.js'
import { PAGES } from '../src/menu/menuData.js'
import { CATALOGS, CHANGELOG } from '../src/site/content/generated.js'
import { pcVehicles } from '../src/menu/platform.js'

test('the preview wraps within the selected platform and resets on switch', () => {
  let state = initialState('de')
  state = reducer(state, { type: 'category', dir: -1 })
  assert.equal(buildModel(state).title, 'Info & Anzeige')
  state = reducer(state, { type: 'platform', lang: 'en', pc: true })
  assert.equal(buildModel(state).tabs.length, 8)
  state = reducer(state, { type: 'category', dir: -1 })
  assert.equal(buildModel(state).title, 'Missions')
  state = reducer(state, { type: 'category', dir: 1 })
  assert.equal(buildModel(state).title, 'Player')
})

test('PC and PS5 preview lists match the vehicle search catalogs', () => {
  for (const pc of [true, false]) {
    const state = initialState('en', pc)
    const vehicles = Object.keys(PAGES).filter(id => id.startsWith('veh_'))
      .flatMap(id => visibleRows(state, id).filter(row => !row.raw.preset).map(row => row.raw.veh.toLowerCase())).sort()
    const catalog = CATALOGS.filter(c => c.path.startsWith('Vehicles / ') && c.path !== 'Vehicles / Police & Service')
      .flatMap(c => pc ? pcVehicles(c.items, c.path === 'Vehicles / Commercial & Utility') : c.items)
      .map(s => s.toLowerCase()).sort()
    assert.equal(vehicles.length, pc ? 287 : 288)
    assert.deepEqual(vehicles, catalog)
    const spawner = reducer(reducer(state, { type: 'selectCategory', index: 3 }), { type: 'activate' })
    const quick = buildModel(spawner).rows.filter(row => row.label.startsWith('Quick: '))
    assert.equal(quick[1].raw.veh, pc ? 'buzzard' : 'annihilator')
  }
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
    assert.ok(model.some(row => row.raw.p === 'police_items'))
    assert.ok(!model.some(row => /soft swap|^Mode$/i.test(row.label)))
    assert.equal(model.some(row => row.label === 'Animal jump'), pc)
    assert.equal(rows('police_items').some(row => row.label === 'Arrest button'), pc)
    assert.equal(rows('gtm_player_items').find(row => row.label === 'Jump height').max, pc ? 15 : 10)
    assert.equal(rows('gtm_bodyguards_items').find(row => row.label === 'Count').max, 7)
    assert.ok(rows('gtm_bodyguards_items').find(row => row.label === 'Defend me').on)
    assert.equal(rows('veh_policeservice').length, 22)
    assert.equal(rows('tcm_screen_items100').length, 96)
    assert.equal(rows('tcm_camera_items100').length, 73)
    assert.ok(rows('k_peds_0')[0].preview.img)
  }
})

