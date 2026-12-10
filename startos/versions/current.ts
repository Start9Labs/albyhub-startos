import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.24.10:0',
  releaseNotes: {
    en_US:
      'Updates payment status displays and QR codes, adds transaction filters, and supports migrating from PostgreSQL to SQLite.',
    es_ES:
      'Renueva los indicadores de estado de los pagos y los códigos QR, añade filtros de transacciones y permite migrar de PostgreSQL a SQLite.',
    de_DE:
      'Überarbeitet die Zahlungsstatusanzeigen und QR-Codes, fügt Transaktionsfilter hinzu und ermöglicht die Migration von PostgreSQL zu SQLite.',
    pl_PL:
      'Odświeża widok statusu płatności i kody QR, dodaje filtry transakcji i umożliwia migrację z PostgreSQL do SQLite.',
    fr_FR:
      'Actualise l’affichage du statut des paiements et les codes QR, ajoute des filtres de transactions et permet de migrer de PostgreSQL vers SQLite.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
