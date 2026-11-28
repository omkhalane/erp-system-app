<div align="center">
  <img src="src/app/icon.svg" width="76" height="76" alt="erp.io logo" />

  <h1>erp.io</h1>
  <p><strong>One workspace. A clearer view of your business.</strong></p>
  <p>A responsive enterprise resource planning dashboard prototype for inventory, sales, human resources, accounting and customer relationships.</p>

  <a href="https://omkhalane.github.io/erp-system-app/"><strong>Explore the demo →</strong></a> ·
  <a href="#getting-started">Get started</a> ·
  <a href="#architecture">Architecture</a>

  <br /><br />
  <a href="https://github.com/omkhalane/erp-system-app/actions/workflows/nextjs.yml"><img src="https://github.com/omkhalane/erp-system-app/actions/workflows/nextjs.yml/badge.svg?branch=main" alt="Build and deploy workflow" /></a>
  <img src="https://img.shields.io/badge/Next.js-15-171717?logo=nextdotjs" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-0891B2?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 3" />
</div>

---

## Overview

**erp.io** explores how the essential operations of a business can fit into a single, approachable web workspace. It combines a modular dashboard, responsive navigation, sample business records and light/dark appearance in a consistent interface.

The application runs without API credentials, account registration or a backend. Open the demo and explore every module using fictional data.

## Features

| Workspace | Capabilities |
| :--- | :--- |
| **Overview** | Illustrative performance indicators, sales visualization, lead sources and recent activity |
| **Inventory** | Product catalog, stock quantities, pricing and reorder levels |
| **Sales** | Sample invoices, customer information and payment status |
| **Human resources** | Employee directory, attendance, leave records and task assignments |
| **Accounting** | Sample debit and credit transactions and expense categories |
| **CRM** | Customer leads, company details, pipeline status and contact dates |
| **Workspace settings** | Editable sample company information persisted locally |
| **Interface** | Responsive sidebar and mobile navigation, light/dark themes, accessible UI primitives |

> **Demo scope:** Module data is illustrative and read-only. Workspace settings are stored locally in the browser, and the demo session is not real authentication. No payments, AI integrations, server database or secure multi-tenant access are implemented. Never enter confidential business information.

## Technology stack

| Layer | Technology |
| :--- | :--- |
| Framework | Next.js App Router, React |
| Language | TypeScript |
| UI | Tailwind CSS, Radix UI, shadcn-style components |
| Visualization | Recharts |
| Icons | Lucide |
| Browser state | React context, sessionStorage and localStorage |
| Build and hosting | GitHub Actions, GitHub Pages, Vercel-compatible Next.js build |

## Getting started

**Prerequisites:** Node.js 20 and npm.

```bash
git clone https://github.com/omkhalane/erp-system-app.git
cd erp-system-app
npm ci
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) and select **Open demo workspace**.

### Available commands

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start the local development server |
| `npm run typecheck` | Validate TypeScript |
| `npm run check` | Run the project type-check command |
| `npm run build` | Compile the production Next.js application |
| `npm start` | Serve a completed standard production build |

No environment variables are needed for local development.

## Architecture

```text
erp-system-app/
├── .github/workflows/     # Build checks and Pages deployment
├── docs/                  # Project scope and roadmap
├── src/
│   ├── app/               # App Router pages, metadata and global styles
│   │   └── dashboard/     # ERP modules and workspace settings
│   ├── components/        # Reusable UI primitives and dashboard charts
│   ├── hooks/             # Demo session, local settings and notifications
│   └── lib/               # Shared utilities
├── next.config.ts         # Standard and static-export configuration
├── package.json
└── vercel.json
```

The App Router provides the module routes. A client-side context manages entry to the demo and workspace settings. Shared UI primitives maintain consistent styling across screens. Sample datasets are embedded in their respective modules.

## Deployment

### GitHub Pages

The [GitHub Actions workflow](https://github.com/omkhalane/erp-system-app/actions/workflows/nextjs.yml) validates TypeScript, builds both deployment targets, checks the exported routes and publishes the static output on successful pushes to `main`.

Set **Settings → Pages → Source** to **GitHub Actions**.

To reproduce the static build locally:

```bash
GITHUB_PAGES=true PAGES_BASE_PATH=/erp-system-app npm run build
```

The generated site is in `out/`.

### Vercel

Import the GitHub repository using the **Next.js** framework preset and the repository root. Use the default Next.js output directory, `npm ci` for installation and `npm run build` for compilation. Leave the Pages-specific environment variables unset.

## Roadmap

The next phase would introduce secure authentication and tenant isolation, persistent validated write operations, real reporting and audit history, verified billing where appropriate, and automated browser tests. See [the project blueprint](docs/blueprint.md) for the distinction between the current prototype and future production work.

## Contributing

Issues and improvements are welcome. For a code contribution, create a focused branch, run `npm run typecheck` and `npm run build`, then open a pull request describing the change and its verification.

---

<div align="center">
  Built by <a href="https://github.com/omkhalane">Om Khalane</a> · <a href="https://github.com/omkhalane/erp-system-app/issues">Report an issue</a>
</div>
