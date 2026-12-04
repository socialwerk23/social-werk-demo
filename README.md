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

- Framework preset: None
- Build command: leer
- Build output directory: `public`
- Production branch: `main`
