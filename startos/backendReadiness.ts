import timers from 'timers/promises'

export const graceSeconds = ['35', '120', '300', '600', '900'] as const
export type GraceSeconds = (typeof graceSeconds)[number]

export function backendReadiness(
  check: () => Promise<boolean>,
  grace: GraceSeconds = '35',
) {
  let wasReady = false
  return async (signal: AbortSignal) => {
    const canWait = wasReady
    // A failed probe must not leave the next startup eligible for grace.
    wasReady = false
    let ready = await check()
    if (!ready && canWait) {
      const deadline = performance.now() + Number(grace) * 1000
      // Allow the dependency's 30 s poll to refresh before the first retry.
      let delay = 35_000
      while (!ready && delay > 0) {
        await timers.setTimeout(delay, undefined, { signal })
        ready = await check()
        delay = Math.min(15_000, deadline - performance.now())
      }
    }
    wasReady = ready
    return ready
  }
}
