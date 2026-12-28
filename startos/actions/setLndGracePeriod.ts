import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { defaultLndGraceSeconds, lndGracePeriodValues } from '../utils'

export const setLndGracePeriod = sdk.Action.withInput(
  'set-lnd-grace-period',
  async ({ effects }) => ({
    name: i18n('Set LND Grace Period'),
    description: i18n(
      'How long to keep Alby Hub running when LND becomes unavailable.',
    ),
    warning: i18n(
      'An unlocked wallet may stay unlocked during this time. Payments may be unavailable until LND recovers.',
    ),
    allowedStatuses: 'only-stopped',
    group: null,
    visibility:
      (await storeJson.read((s) => s.LN_BACKEND_TYPE).const(effects)) === 'LND'
        ? 'enabled'
        : 'hidden',
  }),
  sdk.InputSpec.of({
    LND_GRACE_SECONDS: sdk.Value.select({
      name: i18n('LND Grace Period'),
      values: lndGracePeriodValues,
      default: defaultLndGraceSeconds,
    }),
  }),
  async () => ({
    LND_GRACE_SECONDS:
      (await storeJson.read((s) => s.LND_GRACE_SECONDS).once()) ??
      defaultLndGraceSeconds,
  }),
  async ({ effects, input }) => {
    await storeJson.merge(effects, {
      LND_GRACE_SECONDS: input.LND_GRACE_SECONDS,
    })
  },
)
