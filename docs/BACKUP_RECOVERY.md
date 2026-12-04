# Backup and recovery

QuickServe's database contains account profiles, orders and reviews. Production strategy would include encrypted scheduled full database backups (including the appropriate Auth recovery approach), separate restricted storage, retention, restore tests and documented procedures. This classroom implementation actually exports and restores **order records only**; it is not a complete database or Auth backup.

Target: hourly backup, separate protected storage, RPO = 1 hour, RTO = 2 hours. Example: backup 08:00, failure 11:00, service restored 11:35. Potential recovery point age is 3 h, exceeding the RPO; recovery took 35 min, meeting the RTO. Do not claim that exactly three hours of orders were lost without checking writes.

## Actual local test

Use a disposable local Supabase stack, as in [Setup](SETUP.md), with at least one dummy order. Install Bash, PostgreSQL `psql` and `sha256sum`. Set `QUICKSERVE_LOCAL_RECOVERY=YES` and use the local DB password (set `PGPASSWORD` privately or enter at the prompt). Scripts force `127.0.0.1:54322`; they never accept a remote URL. In the terminal:

```sh
export QUICKSERVE_LOCAL_RECOVERY=YES
bash scripts/backup.sh
```

The CSV and checksum are written to ignored `backups/`. Save a copy to a separate restricted location. Record one existing dummy order UUID. In local Studio only, delete that one test order to simulate loss. Never delete hosted/real records. Then:

```sh
bash scripts/restore.sh backups/orders-YYYYMMDDTHHMMSSZ.csv
```

Use the actual filename printed by backup.sh. The script validates the checksum, stages records in a transaction, and inserts only missing IDs. It preserves newer records and does not overwrite changed statuses. It requires existing referenced test Auth users. If constraints fail, the transaction rolls back. Compare backup row count with recovered-or-present count; verify the specific restored order in the admin page. This is a missing-row recovery exercise, not point-in-time recovery or full disaster restoration. Test a full provider backup separately if required.
