# erp.io

![erp.io mark](src/app/icon.svg)

A responsive ERP workspace prototype built with Next.js, TypeScript and Tailwind CSS. Explore the interface with fictional data — no account, password, payment or API key required.

[GitHub Pages](https://omkhalane.github.io/erp-system-app/) · [Build and deployment history](https://github.com/omkhalane/erp-system-app/actions)

## Explore the workspace

| Module | Available in this demo |
| --- | --- |
| Overview | Sample metrics, sales and lead charts, recent activity |
| Inventory | Read-only sample products, pricing and stock |
| Sales | Read-only sample invoices |
| HR | Sample employees, attendance, leave and tasks |
| Accounting | Read-only sample transactions |
| CRM | Read-only sample customer leads |
| Settings | Edit a fictional company name and tax reference, saved in browser storage |

The demo session is stored in session storage. Settings are local to this browser; other module data is illustrative and read-only. No real authentication, billing, AI integration, database or server-side authorization is implemented. Do not use this app for confidential or operational business data.

## Local development

Use Node.js 20 and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:9002.

```bash
npm run typecheck
npm run build
npm start
```

## Deployment

**GitHub Pages:** In repository Settings → Pages, select GitHub Actions as the source. The workflow builds a static export using the repository base path `/erp-system-app`, checks exported routes, and publishes `out/` after both build targets pass. Pull requests run build checks without publishing.

To reproduce the Pages build locally:

```bash
GITHUB_PAGES=true PAGES_BASE_PATH=/erp-system-app npm run build
```

**Vercel:** Import this repository with the Next.js framework preset and repository root as the root directory. Use `npm ci` and `npm run build`. Do not set the Pages-specific environment variables on Vercel. No application environment variables are required.

## Project layout

- `src/app/` — entry page and ERP module routes
- `src/components/` — reusable UI and charts
- `src/hooks/` — demo session, browser settings and notifications
- `.github/workflows/` — build checks and Pages publishing
- `docs/blueprint.md` — current scope and future production requirements

## Production requirements

Before using real business data, implement server-backed identity and access control, tenant-isolated persistence, validated write operations, audit logs, billing verification and automated integration tests. The legacy Firebase rules in this repository deny access; they are not a configured backend.
