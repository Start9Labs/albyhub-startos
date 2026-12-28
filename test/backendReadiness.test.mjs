import assert from 'node:assert/strict'
import { test } from 'node:test'
import { setImmediate } from 'node:timers/promises'
import { backendReadiness, lndGraceSeconds } from '../startos/utils.ts'

function fixture(t, grace, earlyWakeMs = 0) {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 0 })
  t.mock.method(performance, 'now', () => Math.max(0, Date.now() - earlyWakeMs))
  const controller = new AbortController()
  let available = false
  const probe = t.mock.fn(async () => available)
  const check = backendReadiness(probe, grace)
  return {
    controller,
    probe,
    run(ready) {
      available = ready
      return check(controller.signal)
    },
    recover() {
      available = true
    },
    async tick(ms) {
      await setImmediate()
      t.mock.timers.tick(ms)
      await setImmediate()
    },
  }
}

test('cold start waits for LND without granting grace', async (t) => {
  const f = fixture(t, '600')
  assert.equal(await f.run(false), false)
  assert.equal(await f.run(true), true)
})

test('default rechecks once after 35 seconds', async (t) => {
  const f = fixture(t)
  await f.run(true)
  const result = f.run(false)
  await f.tick(34999)
  assert.equal(f.probe.mock.callCount(), 2)
  f.recover()
  await f.tick(1)
  assert.equal(await result, true)
  assert.equal(f.probe.mock.callCount(), 3)
})

test('default outage gets no second retry if the timer wakes early', async (t) => {
  const f = fixture(t, undefined, 1)
  await f.run(true)
  const result = f.run(false)
  await f.tick(35000)
  await f.tick(1)
  assert.equal(await result, false)
  assert.equal(f.probe.mock.callCount(), 3)
})

for (const grace of lndGraceSeconds) {
  test(`expires at ${grace} s and requires recovery before granting grace again`, async (t) => {
    const f = fixture(t, grace)
    await f.run(true)
    const result = f.run(false)
    await f.tick(35000)
    for (let left = Number(grace) - 35; left > 0; left -= 15) {
      await f.tick(Math.min(left, 15) * 1000)
    }
    assert.equal(await result, false)
    assert.equal(await f.run(false), false)
    assert.equal(await f.run(true), true)
  })
}

test('recovery during a multi-minute outage resets the full window', async (t) => {
  const f = fixture(t, '600')
  await f.run(true)
  for (let i = 0; i < 2; i++) {
    const result = f.run(false)
    await f.tick(35000)
    for (let j = 0; j < 24; j++) await f.tick(15000)
    f.recover()
    await f.tick(15000)
    assert.equal(await result, true)
  }
})

test('stopping cancels a pending retry', async (t) => {
  const f = fixture(t, '900')
  await f.run(true)
  const result = f.run(false)
  await f.tick(35000)
  f.controller.abort()
  await assert.rejects(result, { name: 'AbortError' })
  await f.tick(15000)
  assert.equal(f.probe.mock.callCount(), 3)
})
