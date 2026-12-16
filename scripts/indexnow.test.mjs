import test from 'node:test'
import assert from 'node:assert/strict'
import { changedPaths, notify } from './indexnow.mjs'

const a = 'a'.repeat(64), b = 'b'.repeat(64)
const before = { '/': a, '/en': a, '/blog/old': a, '/product': a }
const after = { '/': a, '/en': a, '/blog/new': b, '/product': b }

test('Only created, modified and removed URLs, no request if unchanged', async () => {
  await notify(after, after, undefined, assert.fail)
  assert.deepEqual(changedPaths(before, after), ['/blog/new', '/blog/old', '/product'])
  assert.throws(() => changedPaths({}, after))
  assert.throws(() => changedPaths(before, { ...after, '//example.org': b }))
  const key = 'sample-key'
  const sent = []
  await notify(before, after, key, async (url, opts) => {
    if (opts.method === 'POST') sent.push(JSON.parse(opts.body).urlList)
    return new Response(key, { status: url.endsWith('/old') ? 404 : 200 })
  })
  assert.deepEqual(sent, [['https://www.seeklon.com/blog/new', 'https://www.seeklon.com/blog/old', 'https://www.seeklon.com/product']])
})

test('Abort before submission on key mismatch or unconfirmed removal', async () => {
  await assert.rejects(notify(before, after, 'sample-key', async () => new Response('wrong')), /key mismatch/)
  await assert.rejects(notify(before, after, 'sample-key', async () => new Response('sample-key')), /Deployment mismatch/)
})
