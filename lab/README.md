# Offline security laboratory — unsafe examples

Do not deploy this branch. No application route has been weakened. The standalone files use dummy data only, run without external services, and intentionally demonstrate unsafe patterns in isolation.

1. Run `node lab/sql.mjs`. The fixed sample name contains an apostrophe; the query concatenation treats it as syntax and fails. This illustrates the unsafe boundary; no attack payload is needed.
2. Open `lab/index.html` directly in a browser (file URL). The XSS example uses a fixed harmless script in an opaque-origin iframe; the access-control example models a missing permission check. No network access or real account is involved.
3. Switch to `security-fixes` and repeat both. Compare `git diff security-lab security-fixes -- lab`.
4. Test real QuickServe customer/admin access on the secure main branch using dummy accounts.
