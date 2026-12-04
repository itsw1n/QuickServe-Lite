# Validation

This project was created incrementally in a new repository. The original QuickServe was not changed.

## Completed checks

- Executed 5 Node tests against actual transpiled catalog and monitoring logic (server-only import stubbed for isolated tests); all passed.
- Checked backup and restore shell syntax.
- See the additional checks below for the final packaging review.

## External checks still required

The npm registry DNS lookup failed (`EAI_AGAIN`), so dependency installation, lockfile creation, full Next.js typechecking, linting, production build and actual browser testing could not be performed here. Docker and PostgreSQL clients were not available, so live Prometheus/Grafana, Supabase migrations/RLS, backup restoration and Vercel/UptimeRobot integration remain unverified. No deployment or monitoring accounts have been created. Dependency/image vulnerability scans also remain outstanding. Do not describe these as passed checks.

Run `npm install`, `npm audit`, `npm run test`, `npm run typecheck`, `npm run lint`, `npm run build`, then complete [Setup](SETUP.md) and the documented live-service acceptance steps. Commit the generated lockfile after a successful install. If a test fails, resolve it before using the application in class.

## Acceptance review

- UI: three pages, consistent semantic tokens and shared layout; no gradient or colored side-stripe styles. Responsive source reviewed; browser rendering not yet verified.
- Security: no service-role key, role checks and column-grant/RLS SQL authored; actual RLS enforcement must be tested with separate test accounts. Lab is offline and not deployed.
- Monitoring: local instrumented operations and real probes; Vercel and local environments are intentionally separate. No invented live metrics.
- Recovery: actual scripts for local missing-order-row recovery only, not full database recovery; live PostgreSQL restore untested.
- Presentation: mapping, demonstration outline, 3 questions and activity included in documentation, not presentation slides.

## Packaging review

TypeScript/TSX syntax transpilation and local imports, documentation links, JSON/YAML/SVG parsing, SQL structural guardrail review, no-gradient/side-stripe check, and rejection of unapproved recovery invocations passed. These static checks do not substitute for framework builds or database execution.

Final counts: 24 TypeScript/TSX files, 50 local import references (before formatting), 28 Markdown links. Repeated the five logic tests after formatting. Both offline SQLite lab versions were executed: the unsafe fixed-input example reported a syntax failure, while the parameterized version returned the expected record. Tailwind CSS compilation and a static TSX-to-HTML render with fixture adapters succeeded; a headless-browser screenshot attempt timed out, so no browser visual or functional pass is claimed. The three branches share the same secure application code.
