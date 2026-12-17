# Social Werk – Demo-Entwürfe

Website-Entwürfe für Kunden, veröffentlicht über Cloudflare Pages unter **demo.social-werk.de**.

## Aufbau

```
public/              ← wird von Cloudflare Pages ausgeliefert
  _headers           ← X-Robots-Tag: noindex für alle Seiten (Entwürfe nie in Google)
  _redirects         ← demo.social-werk.de/ leitet auf social-werk.de weiter
  vohwinkel/         ← demo.social-werk.de/vohwinkel/
    index.html
```

## Neuen Entwurf hinzufügen

1. Ordner `public/<kundenname>/` anlegen (Kleinbuchstaben, ohne Umlaute/Leerzeichen).
2. Entwurf als `index.html` hineinlegen (Bilder als eigene Dateien im selben Ordner oder eingebettet).
3. Committen und auf `main` pushen – Cloudflare veröffentlicht automatisch nach ca. 1 Minute.

## Cloudflare-Einstellungen

Cloudflare Worker `social-werk-demo` mit Git-Anbindung (Workers Builds), Branch `main`.
Die Konfiguration steht in `wrangler.jsonc`: Der Worker liefert nur die statischen Dateien aus `public/` aus.
Eigene Domain: demo.social-werk.de

## Live-Websites von Kunden

Fertige Kundenseiten bekommen ein eigenes Repository und einen eigenen Cloudflare Worker.
Dieses Repository enthält nur Entwürfe (mit noindex).

| Kunde | Repository | Worker | Domain |
|---|---|---|---|
| Elektro Vohwinkel | socialwerk23/elektro-vohwinkel | `elektro-vohwinkel` | www.elektro-vohwinkel.de |
