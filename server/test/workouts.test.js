import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import app from '../src/app.js'

test('Workout API and client', async t => {
  const server = app.listen(0, '127.0.0.1')
  t.after(() => server.close())
  await once(server, 'listening')
  const base = 'http://127.0.0.1:' + server.address().port
  const api = '/api/workouts'
  async function request(method, path, status, data) {
    const response = await fetch(base + path, {
      method,
      headers: data === undefined ? {} : { 'Content-Type': 'application/json' },
      body: typeof data === 'string' ? data : JSON.stringify(data)
    })
    const text = await response.text()
    assert.equal(response.status, status, text)
    if (status === 204) return assert.equal(text, '')
    const result = JSON.parse(text)
    if (status >= 400) {
      assert.ok(result.message || result.error)
      assert.ok(!result.stack)
    }
    return result
  }

  assert.match(await (await fetch(base)).text(), /GymLog/)
  const data = { exercise: 'Row', weight: 40, sets: 3, reps: 8, date: '2026-12-27' }
  const created = await request('POST', api, 201, data)
  const path = api + '/' + created.id
  assert.deepEqual(await request('GET', api + '?search=ROW', 200), [created])
  await request('PUT', path, 200, { ...data, weight: 50 })
  assert.deepEqual(await request('GET', path, 200), { ...created, weight: 50 })
  await request('PUT', path, 400, { ...data, reps: '8' })
  await request('DELETE', path, 204)
  await request('GET', path, 404)
  await request('DELETE', path, 404)
  await request('PUT', path, 404, data)
  await request('POST', api, 400, {})
  await request('POST', api, 400, { ...data, date: '2026-02-30' })
  await request('POST', api, 400, '{')
  await request('GET', api + '/abc', 400)
  await request('GET', api + '?search=a&search=b', 400)
  await request('GET', '/missing', 404)
})
