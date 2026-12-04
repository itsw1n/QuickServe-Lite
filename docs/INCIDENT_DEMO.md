# Incident response: QuickServe

The assigned incident includes failed orders, slow response, increased errors, suspicious login attempts, and a stale backup. Use only the local test environment. Normal baseline: place order successfully, check Grafana and logs, make a test backup. See [Monitoring](MONITORING_SETUP.md) and [Recovery](BACKUP_RECOVERY.md).

1. **Detection:** customer reports a failed order. Set controlled `slow` then `failed` mode; collect actual probe duration, 503s and error counts; show Prometheus alert.
2. **Investigation:** inspect server JSON logs, Grafana panels, database status and failed login events. Generate a few ordinary invalid-password attempts on your own dummy account, not automated guessing. The failed login warning is a clue, not proof of compromise or cause of the outage. Compare backup timestamp. No actual attack is performed.
3. **Containment:** stop the simulated faulty behavior, pause order acceptance if needed, investigate/restrict affected test sessions, preserve logs. Explain rate limiting and session revocation as proposed responses, not automatic implemented controls.
4. **Recovery:** reset mode to `healthy`. If data loss is part of the separate exercise, restore the missing dummy order from the verified local CSV backup. Do not restore merely because a website is slow; first confirm missing data. Compare RPO/RTO targets to incident timeline (the stale-backup example is illustrative).
5. **Verification:** health returns 200, customer can sign in and place order, administrator sees it, restored test order is present, graphs improve and alerts resolve after evaluation. Repeat the access-control check.
6. **Post-incident review:** record impact, duration, cause/evidence, actions, and remaining issues. Improve alert thresholds, rate limiting and hourly backup/restore testing; at least two preventive measures. Distinguish measured effects from simulated causes.
