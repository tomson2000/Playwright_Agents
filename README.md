# Playwright SauceDemo Projekt

Dieses Projekt testet `https://www.saucedemo.com` mit Playwright und TypeScript.

## Enthaltene Tests

- Erfolgreicher Login mit `standard_user`
- Fehlermeldung für `locked_out_user`
- Produkt zum Warenkorb hinzufügen und wieder entfernen

## Setup

```bash
npm install
npx playwright install
```

## Tests ausführen

```bash
npm test
```

Optional:

```bash
npm run test:ui
npm run test:headed
npm run report
```
