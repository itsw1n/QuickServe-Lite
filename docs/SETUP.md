# Local and Vercel setup

## 1. Local website

Use Node 22.13+ and Git. `npm install`, then `npm run test`, `npm run typecheck`, `npm run lint`, `npm run build`, `npm run dev`. On first run Next generates `next-env.d.ts`. If typecheck needs that file first, run `npx next typegen`. The app is intentionally usable as read-only design preview without configuration.

## 2. Supabase

Create a new dedicated classroom project, not the old QuickServe database. In SQL Editor run `supabase/migrations/001_initial.sql` once. In Auth > Users create two dummy users (confirm email via dashboard or use confirmed test users). The trigger creates customer profiles. Promote exactly the intended admin using the SQL Editor (replace the UUID with that user's ID):

```sql
update public.profiles set role='admin' where id='ADMIN-USER-UUID';
```

Copy `.env.example` to `.env.local`, set the project URL, **publishable key** (not service role/secret), and `APP_ORIGIN=http://localhost:3000`. Supabase Auth Site URL and redirect allowlist should include the actual application origin and `/auth/callback` URL when needed. Password sign-in uses the SSR server client directly; callback is available for PKCE code exchange. No public signup is required.

Restart Next. Sign in as customer, place an order, post a review, visit `/admin` (must be denied). Sign out, sign in as admin and open `/admin`; update order status. The database policies deny direct customer status updates, role edits, and reads of other customers' orders. Test with two dummy customers if possible. Inspect Supabase rows using the dashboard; never bypass RLS in application code.

## 3. Vercel

Push only `main` to a private GitHub repository, then import the repository into Vercel. Framework preset Next.js. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `APP_ORIGIN` to the canonical HTTPS URL. Do **not** set `LOCAL_DEMO_ENABLED` or `METRICS_TOKEN` there. Confirm production branch is `main`, disable unnecessary previews, and enable Web Analytics and Speed Insights from the Vercel dashboard if available on your plan. Update Supabase Auth Site URL and registered callbacks to the actual production URL, redeploy if needed. Use test accounts only. Check `/api/health` returns 200 after database setup. Configure UptimeRobot only after a successful deployment.

## 4. Local recovery environment

Install Supabase CLI and Docker separately. Run `supabase init` in a disposable copy (if no config exists), then `supabase start` and `supabase db reset` **only on that disposable local stack** to apply the migration. Use the local API URL and local publishable/anon key reported by `supabase status` in a separate `.env.local`. Create confirmed test accounts in local Studio and promote the admin as above. For recovery, use local PostgreSQL client tools (`psql`, `sha256sum`, Bash; WSL on Windows). Never run reset against a linked hosted project. See [Backup](BACKUP_RECOVERY.md).

## 5. Release check

`npm audit` (review and patch findings; don't blindly force breaking updates), `npm run test`, `npm run typecheck`, `npm run lint`, `npm run build`. Inspect Git changes and ensure `.env.local`, `.metrics-token` and backups are excluded. Full dependency-backed and live-service verification is still required (see [Validation](VALIDATION.md)).
