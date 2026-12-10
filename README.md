# ServiceFlow Restaurant ERP

Ein responsives Restaurant-Dashboard für Umsatz, Bestellungen, Lager,
Personal und tägliche Aufgaben.

## In VS Code starten

Voraussetzungen:

- Node.js 22 oder neuer
- VS Code
- Git
- Eine Neon-Postgres-Datenbank (Connection String)

Projektordner in VS Code öffnen, `.dev.vars.example` nach `.dev.vars` kopieren,
`DATABASE_URL` eintragen und im integrierten Terminal:

```bash
npm ci
npm run dev
```

Danach die angezeigte lokale Adresse im Browser öffnen.

Alternativ: In VS Code `Strg/Cmd + Shift + B` drücken und
**ServiceFlow: Produktions-Build** auswählen. Über **Ausführen und Debuggen**
kann die App samt Entwicklungsserver direkt im Browser gestartet werden.

## Datenbank (Neon)

Die Daten liegen in Neon Postgres (Drizzle ORM, `@neondatabase/serverless`).
Schema: `db/schema.ts`, Migration: `drizzle/`, Beispieldaten: `db/seed.sql`.

```bash
DATABASE_URL=... npm run db:push   # Schema in Neon anlegen
# danach db/seed.sql einmalig ausführen (z. B. im Neon SQL Editor)
```

## Deployment (Cloudflare Workers)

```bash
npx wrangler login
npx wrangler secret put DATABASE_URL   # Neon Connection String
npm run deploy                         # vinext build + wrangler deploy
```

## Wichtige Dateien

| Datei | Zweck |
| --- | --- |
| `app/page.tsx` | Dashboard und Interaktionen |
| `app/api/dashboard/route.ts` | Liest Bestellungen, Lager, Schicht, Aufgaben aus Neon |
| `app/api/tasks/route.ts` | Aufgaben als erledigt/offen markieren |
| `db/` | Drizzle-Schema, Neon-Client, Seed-Daten |
| `app/globals.css` | Farben, Typografie und globale Styles |
| `app/layout.tsx` | Seitentitel und Metadaten |
| `.vscode/` | Editor-, Build- und Debug-Konfiguration |

## Befehle

```bash
npm run dev       # Entwicklungsserver
npm run build     # Produktions-Build
npm run lint      # Code-Prüfung
npm test          # Build und Tests
npm run deploy    # Build und Deployment nach Cloudflare
```

## Technik

- React 19 und TypeScript
- Vinext/Vite
- Tailwind CSS 4
- Lucide Icons
- Neon Postgres mit Drizzle ORM
- Cloudflare Workers als Hosting

Umsatzkennzahlen und das Umsatzdiagramm sind noch Beispieldaten in
`app/page.tsx`.
