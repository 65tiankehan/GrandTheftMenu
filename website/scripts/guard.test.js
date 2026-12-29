import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import { once } from 'node:events'
import { mkdtemp, copyFile, mkdir, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const php = spawnSync('php', ['-v']).status === 0
const digest = '1'.repeat(64)

async function fixture(t) {
  // A unique document root isolates sessions and rate windows from the real website.
  const cwd = await mkdtemp(join(tmpdir(), 'gtm-check-'))
  await copyFile(new URL('../public/guard.php', import.meta.url), join(cwd, 'guard.php'))
  await writeFile(join(cwd, 'index.html'), '<head></head>')
  await mkdir(join(cwd, 'downloads'))
  await writeFile(join(cwd, 'downloads', digest + '.bin'), 'fixture')
  const child = spawn('php', ['-d', 'session.save_path=' + cwd, '-d', 'sys_temp_dir=' + cwd,
    '-S', '127.0.0.1:0', 'guard.php'], { cwd })
  t.after(async () => {
    if (child.exitCode === null && child.signalCode === null) {
      const closed = once(child, 'close')
      child.kill()
      await closed
    }
    await rm(cwd, { recursive: true, force: true, maxRetries: 3 })
  })
  const [line] = await once(child.stderr, 'data')
  const url = String(line).match(/http:\/\/127\.0\.0\.1:\d+/)?.[0]
  assert.ok(url, String(line))
  let cookie = ''
  return async (path = '/', options = {}) => {
    const res = await fetch(url + path, { ...options, headers: { cookie, ...options.headers } })
    cookie = res.headers.get('set-cookie')?.split(';')[0] || cookie
    const text = await res.text()
    return { status: res.status, text, state: text.match(/gtm-check" content="([^"]+)/)?.[1], headers: res.headers }
  }
}

test('verification is session-bound and single-use, with a separate file budget', { skip: !php }, async t => {
  const request = await fixture(t)
  const file = '/guard.php?file=' + digest
  const page = await request()
  assert.match(page.state, /^[a-f0-9]{32}$/)
  assert.match(page.headers.get('cache-control'), /no-store/)
  const verify = () => request('/guard.php', { method: 'POST', headers: { 'X-GTM-Check': page.state } })
  await delay(1100)
  assert.equal((await verify()).status, 204)
  assert.equal((await verify()).status, 403)
  await delay(4100)
  for (let i = 0; i < 6; i++) assert.equal((await request(file)).text, 'fixture')
  const limit = await request(file)
  assert.equal(limit.status, 429)
  assert.equal(limit.headers.get('retry-after'), '30')
})

test('anonymous files, challenge mistakes and burst cooldown', { skip: !php }, async t => {
  const request = await fixture(t)
  assert.equal((await request('/guard.php?file=' + digest)).status, 403)
  const page = await request('/', { headers: { 'User-Agent': 'TestBot' } })
  const [nonce, a, b] = page.state.split(':')
  assert.ok(a && b)
  await delay(1100)
  const post = answer => request('/guard.php', {
    method: 'POST', headers: { 'X-GTM-Check': nonce }, body: new URLSearchParams({ answer }),
  })
  assert.equal((await post('0')).status, 422)
  assert.equal((await post(String(+a + +b))).status, 204)
  for (let i = 5; i < 10; i++) assert.equal((await request()).status, 200)
  const blocked = await request()
  assert.equal(blocked.status, 429)
  assert.equal(blocked.state, 'wait:30')
  assert.equal((await request('/guard.php?file=' + digest, { headers: { cookie: '' } })).status, 429)
})
