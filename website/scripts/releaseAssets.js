// GitHub release downloads don't allow cross-origin reads. Keep a verified,
// same-origin copy of the playable files so the browser can track real bytes.
import { createHash } from 'node:crypto'
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { createReadStream } from 'node:fs'
import { join } from 'node:path'
import { RELEASES_FALLBACK } from '../src/site/content/generated.js'
import { RELEASES_URL } from '../src/site/content/links.js'

const release = RELEASES_FALLBACK.find(r => !r.prerelease)
const assets = new Map()
for (const asset of release?.assets || []) {
  if (!/^(GTM(\+VT)?(_100[23])?_Loader\.elf|GTM(_100[23])?\.elf|GTM_PC_Installer\.bat|GTM-Remote-Loader_v[\d.]+\.exe|GTM_v[\d.]+_(PS5(?:-01\.003\.001)?|PC-XBOX)\.zip)$/.test(asset.name)) continue
  if (!/^sha256:[a-f0-9]{64}$/.test(asset.digest)) continue
  if (asset.url !== `${RELEASES_URL}/download/${release.tag}/${encodeURIComponent(asset.name)}`) continue
  assets.set('downloads/' + asset.digest.slice(7) + '.bin', asset)
}

function verified(data, asset) {
  return data.length === asset.size && 'sha256:' + createHash('sha256').update(data).digest('hex') === asset.digest
}

const pending = new Map()
async function cacheAsset(path, asset) {
  const file = join('node_modules/.cache/gtm', path)
  const cached = await readFile(file).catch(() => null)
  if (cached && verified(cached, asset)) return file
  const response = await fetch(asset.url, { signal: AbortSignal.timeout(90000) })
  if (!response.ok) throw new Error('GitHub HTTP ' + response.status)
  const data = Buffer.from(await response.arrayBuffer())
  if (!verified(data, asset)) throw new Error('Invalid size or SHA-256 for ' + asset.name)
  await mkdir('node_modules/.cache/gtm/downloads', { recursive: true })
  await writeFile(file, data)
  return file
}

function prepare(path, asset) {
  if (!pending.has(path)) pending.set(path, cacheAsset(path, asset).catch(error => {
    pending.delete(path)
    throw error
  }))
  return pending.get(path)
}

export default function releaseAssets() {
  return {
    name: 'gtm-release-assets',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url.slice(1)
        const asset = assets.get(path)
        if (!asset || req.method !== 'GET') return next()
        try {
          const file = await prepare(path, asset)
          res.writeHead(200, { 'Content-Type': 'application/octet-stream', 'Content-Length': asset.size })
          const stream = createReadStream(file)
          res.on('close', () => stream.destroy())
          stream.on('error', () => res.destroy()).pipe(res)
        } catch {
          res.writeHead(503).end()
        }
      })
    },
    async writeBundle({ dir }) {
      await mkdir(join(dir, 'downloads'), { recursive: true })
      await Promise.all([...assets].map(async ([path, asset]) => {
        try {
          await copyFile(await prepare(path, asset), join(dir, path))
        } catch (error) {
          if (process.env.GITHUB_ACTIONS === 'true') {
            throw new Error('Failed to bundle ' + asset.name, { cause: error })
          }
          this.warn(`${asset.name}: ${error.message}. Direct GitHub link available.`)
        }
      }))
    },
  }
}
