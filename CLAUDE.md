# Hinweise für Claude

Dieses Repository enthält Website-Entwürfe der Agentur Social Werk für ihre Kunden.
Alles unter `public/` wird automatisch über den Cloudflare Worker `social-werk-demo` (Konfiguration: `wrangler.jsonc`) unter https://demo.social-werk.de veröffentlicht,
sobald auf `main` gepusht wird.

- Jeder Kunde bekommt einen eigenen Ordner `public/<kundenname>/` mit einer `index.html`.
  Ordnernamen: Kleinbuchstaben, keine Umlaute, keine Leerzeichen (z. B. `mueller-dach`).
- Bestehende Kundenordner nicht löschen oder überschreiben, außer der Nutzer verlangt es ausdrücklich.
- `public/_headers` sperrt alle Entwürfe für Suchmaschinen (noindex). Nicht entfernen.
  Zusätzlich in jede Entwurfsseite `<meta name="robots" content="noindex, nofollow">` setzen.
- Entwürfe ohne externe Verbindungen bauen (Schriften lokal einbinden, kein Google Fonts, keine Tracker,
  keine eingebetteten Karten) – Kunden aus dem Handwerk wurden schon wegen solcher Dinge abgemahnt.
- Nach dem Push dem Nutzer den Link nennen: https://demo.social-werk.de/<kundenname>/
- Keine Zugangsdaten, Steuer-IDs oder internen Notizen ins Repository legen – alles unter `public/` ist öffentlich erreichbar.

## Live-Websites (`sites/`)

- `sites/<kunde>/` enthält LIVE-Websites von Kunden. Ein Push auf `main` geht dort sofort online.
- Live-Seiten haben KEIN `noindex` (sie sollen bei Google gefunden werden) und ein Canonical auf die Kundendomain.
- Änderungen an Live-Seiten vor dem Push mit dem Nutzer abstimmen.
- Entwurf (`public/<kunde>/`) und Live-Seite (`sites/<kunde>/public/`) getrennt halten.
