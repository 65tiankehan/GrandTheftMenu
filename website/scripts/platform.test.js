import test from 'node:test'
import assert from 'node:assert/strict'
import { buildModel, initialState, reducer, visibleRows } from '../src/menu/state.js'
import { PAGES, PC_PAGES, ROOTS, PC_ROOTS } from '../src/menu/menuData.js'
import { CATALOGS, CHANGELOG } from '../src/site/content/generated.js'

test('the preview wraps within the selected platform and resets on switch', () => {
  let state = initialState('de')
  state = reducer(state, { type: 'category', dir: -1 })
  assert.equal(buildModel(state).title, 'Info & Anzeige')
  state = reducer(state, { type: 'platform', lang: 'en', pc: true })
  assert.equal(buildModel(state).tabs.length, PC_ROOTS.length)
  assert.equal(PC_ROOTS.length, 10)   // without Patches and Vice Extras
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
    assert.ok(model.some(row => row.raw.p === 'police_items'))
    assert.ok(!model.some(row => /soft swap|^Mode$/i.test(row.label)))
    assert.equal(model.some(row => row.label === 'Animal jump'), pc)
    assert.ok(!rows('police_items').some(row => row.label === 'Arrest button'))
    assert.equal(rows('player_items').find(row => row.label === 'Jump height').max, 15)
    assert.equal(rows('gtm_bodyguards_items').find(row => row.label === 'Count').max, 7)
    assert.ok(rows('gtm_bodyguards_items').find(row => row.label === 'Defend me').on)
    assert.equal(rows('veh_policeservice').length, 22)
    assert.equal(rows('tcm_screen_items100').length, 96)
    assert.equal(rows('tcm_camera_items100').length, 73)
    assert.ok(rows('k_peds_0')[0].preview.img)
  }
})

