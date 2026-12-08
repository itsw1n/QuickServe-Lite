# QuickServe Lite — Presentation Runbook

Local copy of the complete `QuickServe_Lite.bundle`, prepared for the WST2 Lesson 7 presentation.

## Status (verified locally)

- `npm install` succeeded (lockfile generated).
- `npm test` — 5/5 passing.
- `npm run typecheck` — passing.
- `npm run lint` — clean.
- `npm run build` — production build passing.
- Dev server verified: `/` 200, `/login` 200, `/admin` redirects to `/login?notice=denied`.
- Branches present: `main`, `security-lab`, `security-fixes`.
- `security-lab` and `security-fixes` contain only `lab/` teaching files; application code is identical to `main`.

## Branches

| Branch | Purpose | App code |
|---|---|---|
| `main` | Secure version to run and present | Secure |
| `security-lab` | Offline unsafe teaching examples (`lab/`) | Same secure code |
| `security-fixes` | Offline corrected examples (`lab/`) | Same secure code |

Never deploy `security-lab`. It is an offline demo only.

## Run it

```bash
cd "/mnt/shared/User/Deym/Sir Dennis/QuickServe-Lite"
npm run dev
```

Open http://localhost:3000

To stop the running server: `pkill -f "next dev"`

## Preview mode (current state)

No Supabase credentials are configured, so:

- Storefront and login screen render normally.
- Sign in, ordering, reviews, and admin actions are disabled.
- `/api/health` returns `503 {"status":"unavailable"}` by design.
- `/api/metrics` returns 404 unless `LOCAL_DEMO_ENABLED=true` and `METRICS_TOKEN` are set.
- `/admin` redirects to `/login?notice=denied`.

For a fully interactive demo (accounts, orders, reviews, admin, healthy 200), follow `docs/SETUP.md` with a dedicated Supabase project and put the keys in `.env.local`.

For the Grafana/Prometheus monitoring demo, follow `docs/MONITORING_SETUP.md` and use Docker. It needs a working Supabase connection for a healthy health check.

## Four-member demonstration flow

| Member | Show | Where |
|---|---|---|
| 1 | Monitoring indicators, normal vs abnormal, logs/metrics/traces | Grafana after `docs/MONITORING_SETUP.md` |
| 2 | UptimeRobot, Prometheus, Grafana setup and alert | External dashboards per docs |
| 3 | Three offline security examples and fixes, DoS, admin access check | `security-lab` / `security-fixes` branches, `/admin` |
| 4 | Secure delivery, backup/restore, RTO/RPO, recovery | `docs/BACKUP_RECOVERY.md`, `scripts/` |
| Everyone | Six-stage incident workflow and preventive measures | `docs/INCIDENT_DEMO.md` |

Full outline: `docs/DEMONSTRATION_GUIDE.md`. Acceptance mapping: `docs/GOALS.md`. Checks: `docs/VALIDATION.md`.

## Showing the lab branches

```bash
git switch security-lab
# inspect lab/README.md, lab/index.html, lab/sql.mjs
git switch security-fixes
# inspect corrected examples
git switch main
```

The lab pages are intentionally unsafe and meant to be read/run in isolation, not deployed.

## Honest limitations

- No screenshots or metrics are presented as "live" unless the backing service is actually running.
- UptimeRobot/Vercel/Supabase/Grafana accounts are external and were not configured here.
- The health check validates database read availability; without Supabase it fails by design.
