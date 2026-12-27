import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.24.11:1',
  releaseNotes: {
    en_US:
      'LND users can now choose how long Alby Hub waits before stopping when LND becomes unavailable. The default remains 35 seconds.',
    es_ES:
      'Los usuarios de LND pueden elegir cuánto espera Alby Hub antes de detenerse si LND deja de estar disponible. El valor predeterminado sigue siendo de 35 segundos.',
    de_DE:
      'Wer LND nutzt, kann jetzt festlegen, wie lange Alby Hub bei einem LND-Ausfall bis zum Anhalten wartet. Die Voreinstellung bleibt bei 35 Sekunden.',
    pl_PL:
      'Użytkownicy LND mogą wybrać, jak długo Alby Hub czeka przed zatrzymaniem w razie utraty dostępu do LND. Domyślny czas to nadal 35 sekund.',
    fr_FR:
      'Les utilisateurs de LND peuvent choisir le délai avant l’arrêt d’Alby Hub si LND devient indisponible. Le délai par défaut reste de 35 secondes.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
