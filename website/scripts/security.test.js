import test from 'node:test'
import assert from 'node:assert/strict'
import { releasePage, trustedRepoUrl } from '../src/site/lib/releaseUrl.js'
import { safeHref } from '../src/site/ui/safeHref.js'

const FILE = 'https://github.com/APOTHEKKER/GrandTheftMenu/releases/download/v0.9.5/GTM%2BVT_Loader.elf'
const PAGE = 'https://github.com/APOTHEKKER/GrandTheftMenu/releases/tag/v0.9.5'

test('release links stay on this repository and files are not the click target', () => {
  assert.equal(trustedRepoUrl(FILE), FILE)
  assert.equal(releasePage(FILE), PAGE)
  assert.equal(releasePage(PAGE), PAGE)
  assert.equal(releasePage('https://github.com/APOTHEKKER/GrandTheftMenu/releases'), 'https://github.com/APOTHEKKER/GrandTheftMenu/releases')
  assert.equal(releasePage('https://github.com/APOTHEKKER/GrandTheftMenu/releases/latest'), 'https://github.com/APOTHEKKER/GrandTheftMenu/releases/latest')
  for (const bad of [
    'javascript:alert(1)',
    'https://evil.example/GTM.exe',
    'https://github.com/other/repo/releases/download/v1/a.exe',
    'https://github.com.evil.example/APOTHEKKER/GrandTheftMenu/releases',
    'https://user:pass@github.com/APOTHEKKER/GrandTheftMenu/releases',
    'http://github.com/APOTHEKKER/GrandTheftMenu/releases/tag/v0.9.5',
    'https://objects.githubusercontent.com/APOTHEKKER/GrandTheftMenu/file',
    'https://github.com/APOTHEKKER/GrandTheftMenu/releases/download/v0.9.5/../secret',
    'https://github.com/APOTHEKKER/GrandTheftMenu/releases/download/%2e%2e/secret',
  ]) {
    assert.equal(trustedRepoUrl(bad), null, bad)
    assert.equal(releasePage(bad), null, bad)
  }
})

test('markdown links are https or on this site', () => {
  assert.equal(safeHref('https://github.com/APOTHEKKER/GrandTheftMenu'), 'https://github.com/APOTHEKKER/GrandTheftMenu')
  assert.equal(safeHref('#install'), '#install')
  assert.equal(safeHref('/ui/logo.png'), '/ui/logo.png')
  assert.equal(safeHref('docs/PC.md'), 'docs/PC.md')
  for (const bad of ['javascript:alert(1)', 'JAVASCRIPT:alert(1)', 'data:text/html,hi', 'http://github.com/a', '//evil.example', '\\\\evil.example', '  javascript:alert(1)']) {
    assert.equal(safeHref(bad), null, bad)
  }
})
