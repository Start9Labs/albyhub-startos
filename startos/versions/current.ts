import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.24.11:0',
  releaseNotes: {
    en_US:
      'Budget warnings now include fees. Improved payment status tracking for LND and phoenixd.',
    es_ES:
      'Los avisos de presupuesto ahora incluyen las comisiones. Se ha mejorado el seguimiento del estado de los pagos en LND y phoenixd.',
    de_DE:
      'Budgetwarnungen berücksichtigen jetzt Gebühren. Der Zahlungsstatus wird bei LND und phoenixd zuverlässiger erfasst.',
    pl_PL:
      'Ostrzeżenia o budżecie uwzględniają teraz opłaty. Usprawniono śledzenie statusu płatności w LND i phoenixd.',
    fr_FR:
      'Les alertes de budget tiennent désormais compte des frais. Le suivi des paiements sur LND et phoenixd est plus fiable.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
