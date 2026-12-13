// Build the search index from the same tables as the preview. The release
// documentation may lag behind the local menu, especially between versions.
import { trParts } from '../../menu/lang.js'
import { initialState, menuPage, menuDescription } from '../../menu/state.js'

const kinds = { fold: 'submenu', int: 'value', list: 'choice', keys: 'info' }
const catalogPage = /^(veh_|wpn_|k_peds_|mr_ch|tcm_(screen|camera|fog)_items|gtm_loadout_items)/

export function edition(pc) {
  const catalogs = []
  let vehicles = 0
  const categories = initialState('en', pc).roots.map(root => {
    const pages = []
    function visit(id, path) {
      const page = menuPage(pc, id)
      if (catalogPage.test(id)) {
        const items = page.rows.map(r => r.t)
        catalogs.push({ path, items, count: items.length })
        if (id.startsWith('veh_')) vehicles += page.rows.filter(row => !row.preset).length
        return
      }
      const rows = []
      pages.push({ path, rows })
      for (const row of page.rows) {
        if (row.k === 'section') continue
        const description = lang => menuDescription(pc, lang, row.veh ? '@vehicle' : page.t, row.t.replace(/^Quick: /, ''))
        rows.push({
          name: row.t, type: kinds[row.k] || row.k, options: row.o,
          range: row.k === 'int' ? `${row.min} – ${row.max}` : undefined,
          desc: description('en'),
          de: pc ? null : { name: trParts('de', row.t), desc: description('de'), options: row.o?.map(o => trParts('de', o)) },
        })
        if (row.p && !(id === 'vice_vehicle' && row.p === 'spawner')) {
          visit(row.p, row.k === 'fold' ? path : path + ' / ' + row.t)
        }
      }
    }
    visit(root.p, root.t)
    return { name: root.t, pages, count: pages.reduce((n, p) => n + p.rows.length, 0) }
  })
  return { pc, label: pc ? 'PC (XBOX)' : 'PS5', categories, catalogs, vehicles }
}
