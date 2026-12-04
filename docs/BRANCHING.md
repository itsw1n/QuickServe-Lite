# Branching

- `main`: secure website only; Vercel production branch.
- `security-lab`: same secure app plus standalone offline teaching examples under `lab/` (no deployed routes, no production credentials). Use only local Git and dummy data.
- `security-fixes`: descends from `security-lab`; replaces examples with corrected versions. Same application UI. Never merge the lab branch into production.

Clone the provided bundle: `git clone QuickServe_Lite.bundle QuickServe-Lite`; `cd QuickServe-Lite`; `git branch -a`. `git switch -c security-lab --track origin/security-lab` then follow `lab/README.md`; `git switch main`; `git switch -c security-fixes --track origin/security-fixes`. Later switches use `git switch security-lab` / `git switch security-fixes`. Ensure clean working tree first. A Git branch alone is not isolation: lab uses offline dummy data and no network listener or deployed endpoints.

For remote deployment: `git remote rename origin bundle-source`, `git remote add origin YOUR_PRIVATE_GITHUB_REPOSITORY_URL`, `git push -u origin main`. Do not push all branches to a Vercel-connected repository. Use branch protection and review diffs. Never commit keys or backups.
