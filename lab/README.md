# Offline security laboratory — corrected examples

Do not deploy this branch. No application route has been weakened. The standalone files use dummy data only, run without external services, and intentionally demonstrate unsafe patterns in isolation.

1. Run `node lab/sql.mjs`. The fixed sample name contains an apostrophe; the prepared statement returns the matching record safely.
2. Open `lab/index.html` directly in a browser (file URL). The XSS example displays markup as text; the access-control example models an enforced role check. No network access or real account is involved.
3. Switch to `security-lab` to compare the unsafe patterns. Compare `git diff security-lab security-fixes -- lab`.
4. Test real QuickServe customer/admin access on the secure main branch using dummy accounts.
