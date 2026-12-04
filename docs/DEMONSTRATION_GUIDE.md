# Demonstration outline (four members)

No long presentation script. Use this as a preparation checklist, alongside the instructor's [guidelines](reference/lesson-7.md).

| Member | Topic and evidence |
|---|---|
| 1 | Monitoring: normal/abnormal Grafana dashboard, explain logs, metrics, traces and at least two indicators. |
| 2 | Tools: explain UptimeRobot, Prometheus and Grafana, show setup, dashboard and alert; detection and investigation. |
| 3 | Security: three offline branch examples and fixes; discuss DoS; actual secure admin access test. |
| 4 | Secure delivery, backup/restore, RTO/RPO; containment, recovery, verification. |
| Everyone | Complete six-stage incident workflow, post-incident review, two preventive measures. |

Prepare slides (short points, diagrams), demonstration outline, screenshots or reports from your **actual** setup, three questions with answers, and one class activity; submit at least one day before presentation per detailed guide. Do not claim a live screenshot is available before running the services.

## Knowledge checks

1. Why can a website be online but still perform poorly? Availability alone does not measure latency or errors.
2. How do Prometheus and Grafana work together? Prometheus collects metrics; Grafana queries and visualizes them.
3. What is the difference between RTO and RPO? RTO is the target restoration time; RPO is the maximum acceptable recovery-point age/data-loss window measured in time.

## Class activity

Give this illustrative sample: health checks fail twice, response time rises from 0.4 s to 2.1 s, 30% of instrumented operations fail, failed logins increase, last backup is 3 h old. Ask classmates to identify two abnormal indicators, propose the first investigation, distinguish suspicious logins from confirmed compromise, and choose a recovery action. Expected: slow responses and failed checks/error rate; inspect logs/metrics and database; login failures are a clue only; fix the service, restore only if records are lost, verify, improve backups and security. With 1 h RPO, the stale backup exceeds target.
