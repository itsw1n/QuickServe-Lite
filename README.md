# QuickServe Lite

A three-page online ordering application for WST2 Lesson 7: Application Monitoring, Delivery Security and Recovery. This separate project replaces the oversized demonstration scope, not the original repository.

## Start here

Requires Node.js 22.13+ (prefer a currently supported patched release), npm, and a dedicated Supabase project for authentication and database operations.

```sh
npm install
npm run test
npm run typecheck
npm run lint
npm run build
npm run dev
```

Open http://localhost:3000. Without Supabase credentials the menu and layout are visible in preview mode; sign-in and database actions are disabled. A 503 health result in preview mode is intentional. Follow [Setup](docs/SETUP.md) to enable actual accounts, orders and reviews. No account credentials are embedded.

The application has three customer-facing/admin pages: `/`, `/login`, `/admin`. Use the protected admin page for orders; use external monitoring tools for technical metrics. No shopping cart, product CRUD, custom monitoring UI or payment processing.

## Documentation

| Guide | Contents |
|---|---|
| [Goals](docs/GOALS.md) | Assignment mapping and acceptance criteria |
| [Context](docs/CONTEXT.md) | Small architecture, decisions and styling |
| [Setup](docs/SETUP.md) | Supabase, local development and Vercel |
| [Monitoring](docs/MONITORING_SETUP.md) | UptimeRobot, Prometheus, Grafana, normal/abnormal tests |
| [Branching](docs/BRANCHING.md) | Secure main and offline lab/fixes branches |
| [Security demo](docs/SECURITY_DEMO.md) | Three safe examples, DoS, delivery security |
| [Backup and recovery](docs/BACKUP_RECOVERY.md) | Local order recovery, RTO/RPO |
| [Incident demo](docs/INCIDENT_DEMO.md) | Six incident response stages |
| [Demonstration guide](docs/DEMONSTRATION_GUIDE.md) | Four-member workflow, questions and class activity |
| [Validation](docs/VALIDATION.md) | Actual checks and outstanding external checks |

## Architecture references (original rules)

[Next architecture](docs/reference/architecture.md) · [Structure](docs/reference/structure.md) · [Supabase SSR](docs/reference/nextjs.md) · [Tailwind architecture](docs/reference/tailwind-architecture.md) · [Components](docs/reference/components.md) · [Tokens](docs/reference/tokens.md) · [Responsive](docs/reference/responsive.md) · [Instructor guidelines](docs/reference/lesson-7.md)

Only `main` may be deployed. The security lab is a separate offline exercise; do not push it to a Vercel-connected remote. No real payments or production data. Review the validation report before claiming a working live deployment.
