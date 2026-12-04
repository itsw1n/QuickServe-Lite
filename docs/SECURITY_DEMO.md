# Security demonstrations

Use `security-lab` and `security-fixes` only offline. The teaching files are isolated and do not change the secure Next app. SQL example runs against an in-memory SQLite database with fixed dummy input; XSS and broken access-control are contained simulations. Compare branches and verify the corrected result. No third-party attacks, real bypass attempts or real credentials.

| Risk | Explain | Fix / verification |
|---|---|---|
| SQL injection | Combining untrusted input with query syntax can alter the query. Lab fixed name with an apostrophe shows why mixing syntax and data breaks a query. | Prepared statement handles the name as data; compare output. Actual app uses Supabase safe query operations. |
| XSS | Rendering untrusted markup as HTML can allow a script to execute in another user's browser. | Lab uses a fixed harmless script in a sandbox without same-origin access; corrected output is text. The real review component renders `{r.body}` through React. |
| Broken authentication/access control | A hidden admin link is not authorization. A server that ignores roles could return restricted orders. | Offline simulation compares missing role check vs enforced check. Actual test: sign in as customer and visit `/admin`, then admin; customer is denied, admin is allowed. Database RLS enforces access too. |
| DoS | Excessive traffic or expensive requests can consume resources and prevent legitimate users from using a service. | Discuss rate limits, timeouts, caching, capacity and monitoring. Do not flood or attack any site. |

Secure delivery: show a dummy hard-coded password (e.g. `DB_PASSWORD = "example-only"`) versus `process.env.DB_PASSWORD`, then `.env.example` placeholders and ignored `.env.local`. Never show actual tokens. Explain DevSecOps: security checks in planning, development, CI, deployment and operations. Run `npm audit` after installation; inspect dependency and container versions, use an approved image scanner (e.g. `docker scout cves IMAGE` if available), fix verified issues and retest. No claim that dependencies/images are vulnerability-free without scans.
