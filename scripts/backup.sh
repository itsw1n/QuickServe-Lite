#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
# Fixed local Supabase database endpoint; never accepts a remote DSN.
[[ ${QUICKSERVE_LOCAL_RECOVERY:-} == YES ]] || { echo 'Use only disposable local Supabase. Set QUICKSERVE_LOCAL_RECOVERY=YES.'; exit 1; }
export PGHOST=127.0.0.1 PGPORT=54322 PGDATABASE=postgres PGUSER=postgres
unset PGSERVICE PGSERVICEFILE PGOPTIONS
umask 077
mkdir -p backups
file="backups/orders-$(date -u +%Y%m%dT%H%M%SZ).csv"
[[ ! -e "$file" ]] || { echo 'Backup already exists'; exit 1; }
tmp=$(mktemp backups/.orders.XXXXXX)
trap 'rm -f "$tmp"' EXIT
psql -X -v ON_ERROR_STOP=1 -c '\copy public.orders(id,customer_id,product_id,status,created_at) TO STDOUT WITH (FORMAT csv, HEADER true)' > "$tmp"
mv "$tmp" "$file"
sha256sum "$file" > "$file.sha256"
printf 'Backup: %s\n' "$file"
