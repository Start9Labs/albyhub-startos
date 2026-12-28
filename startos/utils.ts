import timers from 'node:timers/promises'

export const uiPort = 8080

export const lndGracePeriodValues = {
  '35': '35 s',
  '120': '2 min',
  '300': '5 min',
  '600': '10 min',
  '900': '15 min',
} as const

type LndGraceSeconds = keyof typeof lndGracePeriodValues
export const lndGraceSeconds = Object.keys(
  lndGracePeriodValues,
) as LndGraceSeconds[]
export const defaultLndGraceSeconds = '35' satisfies LndGraceSeconds

const firstRetryMs = Number(defaultLndGraceSeconds) * 1000
const retryIntervalMs = 15_000

/** Grants grace only after readiness succeeds in the current run. */
export function backendReadiness(
  check: () => Promise<boolean>,
  grace: LndGraceSeconds = defaultLndGraceSeconds,
) {
  const graceMs = Number(grace) * 1000
  let wasReady = false
  return async (signal: AbortSignal) => {
    const probe = async () => {
      signal.throwIfAborted()
      const ready = await check()
      signal.throwIfAborted()
      return ready
    }
    const canWait = wasReady
    wasReady = false
    let ready = await probe()
    if (!ready && canWait) {
      const failedAt = performance.now()
      const deadline = failedAt + graceMs
      // The first retry waits for the dependency's 30-second poll.
      let retryAt = failedAt + firstRetryMs
      while (!ready) {
        const delay = Math.max(0, Math.ceil(retryAt - performance.now()))
        await timers.setTimeout(delay, undefined, { signal })
        ready = await probe()
        const now = performance.now()
        if (retryAt === deadline || now >= deadline) break
        retryAt = Math.min(now + retryIntervalMs, deadline)
      }
    }
    wasReady = ready
    return ready
  }
}
