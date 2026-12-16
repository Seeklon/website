// Run AFTER a successful deployment. The only persisted state is a previously
// verified inventory of public URLs and their content hashes, outside Git.
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const host = 'www.seeklon.com'
const origin = 'https://' + host
const keyLocation = origin + '/indexnow.txt'

export function changedPaths(before, after) {
  for (const inventory of [before, after]) {
    if (!inventory?.['/'] || !inventory['/en']) throw new Error('Missing or incomplete inventory')
    for (const [path, hash] of Object.entries(inventory)) {
      if (!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path) || !/^[0-9a-f]{64}$/.test(hash)) {
        throw new Error('Invalid inventory entry')
      }
    }
  }
  return [...new Set([...Object.keys(before), ...Object.keys(after)])]
    .filter(path => before[path] !== after[path]).sort()
}

export async function notify(before, after, key, request = fetch) {
  const paths = changedPaths(before, after)
  if (!paths.length) return
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key ?? '')) throw new Error('Invalid INDEXNOW_KEY')
  const options = { redirect: 'manual', signal: AbortSignal.timeout(60000) }
  const verification = await request(keyLocation, options)
  if (!verification.ok || (await verification.text()).trim() !== key) throw new Error('Public key mismatch')
  const urlList = []
  for (const path of paths) {
    const url = origin + path
    const response = await request(url, { ...options, method: 'HEAD' })
    const valid = after[path] ? response.status === 200 : [404, 410].includes(response.status)
    if (!valid) throw new Error(`Deployment mismatch: ${path} (${response.status})`)
    urlList.push(url)
  }
  const response = await request('https://api.indexnow.org/indexnow', {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
  })
  if (!response.ok) throw new Error(`IndexNow HTTP ${response.status}`)
  console.log(`IndexNow HTTP ${response.status}`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [previous, current, flag] = process.argv.slice(2)
  if (!previous || !current || (flag && flag !== '--send')) throw new Error('Usage: indexnow.mjs previous.json current.json [--send]')
  const load = async file => JSON.parse(await readFile(file, 'utf8'))
  const before = await load(previous)
  const after = await load(current)
  console.log(changedPaths(before, after))
  if (flag === '--send') await notify(before, after, process.env.INDEXNOW_KEY)
}
