import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.24.9:0',
  releaseNotes: {
    en_US:
      'Updated Alby Hub to 1.24.9. Adds a hold invoices permission for app connections, lets you edit an active auto swap, shows when a swap-in deposit confirms, accepts uppercase taproot addresses when sending, and improves matching of received payments to transactions. Full changes: https://github.com/getAlby/hub/compare/v1.24.8...v1.24.9',
    es_ES:
      'Actualiza Alby Hub a 1.24.9. Añade un permiso de facturas retenidas para las conexiones de aplicaciones, permite editar un intercambio automático activo, muestra cuándo se confirma un depósito de intercambio entrante, acepta direcciones taproot en mayúsculas al enviar y mejora la asociación de los pagos recibidos con las transacciones. Cambios completos: https://github.com/getAlby/hub/compare/v1.24.8...v1.24.9',
    de_DE:
      'Aktualisiert Alby Hub auf 1.24.9. Fügt eine Berechtigung für Hold-Rechnungen bei App-Verbindungen hinzu, erlaubt das Bearbeiten eines aktiven Auto-Swaps, zeigt an, wann eine Swap-in-Einzahlung bestätigt ist, akzeptiert Taproot-Adressen in Großbuchstaben beim Senden und ordnet empfangene Zahlungen zuverlässiger Transaktionen zu. Alle Änderungen: https://github.com/getAlby/hub/compare/v1.24.8...v1.24.9',
    pl_PL:
      'Aktualizuje Alby Hub do wersji 1.24.9. Dodaje uprawnienie do faktur wstrzymanych dla połączeń aplikacji, pozwala edytować aktywną automatyczną wymianę, pokazuje potwierdzenie depozytu wymiany przychodzącej, akceptuje adresy taproot pisane wielkimi literami przy wysyłaniu i lepiej dopasowuje otrzymane płatności do transakcji. Pełna lista zmian: https://github.com/getAlby/hub/compare/v1.24.8...v1.24.9',
    fr_FR:
      "Met à jour Alby Hub vers 1.24.9. Ajoute une autorisation de factures retenues pour les connexions d'applications, permet de modifier un échange automatique actif, indique quand un dépôt d'échange entrant est confirmé, accepte les adresses taproot en majuscules lors des envois et associe mieux les paiements reçus aux transactions. Modifications complètes : https://github.com/getAlby/hub/compare/v1.24.8...v1.24.9",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
