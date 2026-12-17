# Website Elektro Vohwinkel

Live-Website von Elektro Vohwinkel, Elektrotechnikbetrieb e. K. (Duisburg), betreut von Social Werk.

- Adresse: https://www.elektro-vohwinkel.de (ohne www leitet per Cloudflare-Regel auf www um)
- Hosting: Cloudflare Worker `elektro-vohwinkel`, automatisch gebaut bei jedem Push auf `main`
- Domain und E-Mail: weiterhin bei Strato (Kunde ist Inhaber), DNS über Cloudflare

## Aufbau

```
public/
  index.html    ← komplette Website (Bilder, Logos und Schrift eingebettet, keine externen Verbindungen)
  robots.txt
  sitemap.xml
wrangler.jsonc  ← Worker-Konfiguration
```
