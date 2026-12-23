import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.24.11:0',
  releaseNotes: {
    en_US: `Updated Alby Hub to 1.24.11.

- LND and phoenixd: a payment whose connection is interrupted stays pending until its result is known.
- phoenixd: invoices keep the expiry they were requested with.
- LDK: settling or canceling a hold invoice reports the actual result.
- App budget warnings count payment fees.
- A startup error no longer stays on screen once the node is running.
- Security: after setup, connecting an Alby Account requires being logged in to Alby Hub.

[Full changes](https://github.com/getAlby/hub/compare/v1.24.10...v1.24.11)`,
    es_ES: `Actualiza Alby Hub a 1.24.11.

- LND y phoenixd: un pago cuya conexión se interrumpe sigue pendiente hasta que se conoce su resultado.
- phoenixd: las facturas conservan el vencimiento con el que se solicitaron.
- LDK: al liquidar o cancelar una factura retenida se informa del resultado real.
- Los avisos de presupuesto de las aplicaciones incluyen las comisiones de pago.
- Un error de inicio ya no permanece en pantalla cuando el nodo está en funcionamiento.
- Seguridad: tras la configuración, conectar una cuenta de Alby requiere haber iniciado sesión en Alby Hub.

[Cambios completos](https://github.com/getAlby/hub/compare/v1.24.10...v1.24.11)`,
    de_DE: `Aktualisiert Alby Hub auf 1.24.11.

- LND und phoenixd: Eine Zahlung, deren Verbindung unterbrochen wird, bleibt ausstehend, bis ihr Ergebnis bekannt ist.
- phoenixd: Rechnungen behalten die angeforderte Ablaufzeit.
- LDK: Beim Abrechnen oder Stornieren einer Hold-Rechnung wird das tatsächliche Ergebnis gemeldet.
- Budgetwarnungen für Apps berücksichtigen die Zahlungsgebühren.
- Ein Startfehler wird nicht mehr angezeigt, sobald der Knoten läuft.
- Sicherheit: Nach der Einrichtung muss man bei Alby Hub angemeldet sein, um ein Alby-Konto zu verbinden.

[Alle Änderungen](https://github.com/getAlby/hub/compare/v1.24.10...v1.24.11)`,
    pl_PL: `Aktualizuje Alby Hub do 1.24.11.

- LND i phoenixd: płatność, której połączenie zostało przerwane, pozostaje oczekująca, dopóki jej wynik nie jest znany.
- phoenixd: faktury zachowują żądany termin ważności.
- LDK: rozliczenie lub anulowanie faktury wstrzymanej zgłasza rzeczywisty wynik.
- Ostrzeżenia o budżecie aplikacji uwzględniają opłaty za płatności.
- Błąd uruchamiania nie pozostaje już na ekranie, gdy węzeł działa.
- Bezpieczeństwo: po konfiguracji połączenie konta Alby wymaga zalogowania do Alby Hub.

[Pełna lista zmian](https://github.com/getAlby/hub/compare/v1.24.10...v1.24.11)`,
    fr_FR: `Met à jour Alby Hub vers la version 1.24.11.

- LND et phoenixd : un paiement dont la connexion est interrompue reste en attente jusqu'à ce que son résultat soit connu.
- phoenixd : les factures conservent l'expiration demandée.
- LDK : le règlement ou l'annulation d'une facture en attente indique le résultat réel.
- Les alertes de budget des applications tiennent compte des frais de paiement.
- Une erreur de démarrage ne reste plus affichée une fois le nœud en marche.
- Sécurité : après la configuration, la connexion d'un compte Alby exige d'être connecté à Alby Hub.

[Toutes les modifications](https://github.com/getAlby/hub/compare/v1.24.10...v1.24.11)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
