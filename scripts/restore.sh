#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
[[ ${QUICKSERVE_LOCAL_RECOVERY:-} == YES ]] || { echo 'Use only disposable local Supabase. Set QUICKSERVE_LOCAL_RECOVERY=YES.'; exit 1; }
file=${1:-}
[[ "$file" =~ ^backups/orders-[0-9]{8}T[0-9]{6}Z\.csv$ && -f "$file" && -f "$file.sha256" ]] || { echo 'Supply a backup path created by backup.sh'; exit 1; }
# Verify the exact input file, not a filename supplied by an untrusted checksum file.
expected=$(cut -d ' ' -f1 "$file.sha256")
actual=$(sha256sum "$file" | cut -d ' ' -f1)
[[ "$expected" == "$actual" ]] || { echo 'Checksum mismatch'; exit 1; }
export PGHOST=127.0.0.1 PGPORT=54322 PGDATABASE=postgres PGUSER=postgres
unset PGSERVICE PGSERVICEFILE PGOPTIONS
# Merge missing rows only; preserve newer rows and existing statuses. All steps in one transaction.
psql -X -v ON_ERROR_STOP=1 <<SQL
begin;
create temp table restore_orders (like public.orders including defaults) on commit drop;
\copy restore_orders(id,customer_id,product_id,status,created_at) FROM '$file' WITH (FORMAT csv, HEADER true)
insert into public.orders(id,customer_id,product_id,status,created_at)
select id,customer_id,product_id,status,created_at from restore_orders on conflict (id) do nothing;
select count(*) as backup_rows from restore_orders;
select count(*) as recovered_or_already_present from restore_orders r join public.orders o on o.id=r.id;
commit;
SQL
