import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.24.10:0',
  releaseNotes: {
    en_US:
      'Updated Alby Hub to 1.24.10. Rounds sub-satoshi amounts correctly and validates payment amounts, leaves headroom in the maximum swap-out amount so swaps no longer fail at the limit, tightens validation of hold invoice and swap refund requests from app connections, and fixes filtering of the app connections list. Full changes: https://github.com/getAlby/hub/compare/v1.24.9...v1.24.10',
    es_ES:
      'Actualiza Alby Hub a 1.24.10. Redondea correctamente los importes inferiores a un satoshi y valida los importes de los pagos, deja margen en el importe máximo de intercambio saliente para que los intercambios ya no fallen en el límite, refuerza la validación de las solicitudes de facturas retenidas y de reembolso de intercambios de las conexiones de aplicaciones y corrige el filtrado de la lista de conexiones de aplicaciones. Cambios completos: https://github.com/getAlby/hub/compare/v1.24.9...v1.24.10',
    de_DE:
      'Aktualisiert Alby Hub auf 1.24.10. Rundet Beträge unter einem Satoshi korrekt und prüft Zahlungsbeträge, lässt beim maximalen Swap-out-Betrag Spielraum, damit Swaps an der Grenze nicht mehr fehlschlagen, prüft Hold-Rechnungs- und Swap-Erstattungsanfragen von App-Verbindungen strenger und behebt das Filtern der Liste der App-Verbindungen. Alle Änderungen: https://github.com/getAlby/hub/compare/v1.24.9...v1.24.10',
    pl_PL:
      'Aktualizuje Alby Hub do wersji 1.24.10. Poprawnie zaokrągla kwoty poniżej jednego satoshi i weryfikuje kwoty płatności, zostawia zapas przy maksymalnej kwocie wymiany wychodzącej, aby wymiany nie kończyły się błędem na limicie, zaostrza weryfikację żądań faktur wstrzymanych i zwrotów wymian od połączeń aplikacji oraz naprawia filtrowanie listy połączeń aplikacji. Pełna lista zmian: https://github.com/getAlby/hub/compare/v1.24.9...v1.24.10',
    fr_FR:
      "Met à jour Alby Hub vers 1.24.10. Arrondit correctement les montants inférieurs à un satoshi et valide les montants des paiements, garde une marge sur le montant maximal d'échange sortant pour que les échanges n'échouent plus à la limite, renforce la validation des demandes de factures retenues et de remboursement d'échange provenant des connexions d'applications, et corrige le filtrage de la liste des connexions d'applications. Modifications complètes : https://github.com/getAlby/hub/compare/v1.24.9...v1.24.10",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
