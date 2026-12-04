# Monitoring from scratch

## Online: UptimeRobot and Vercel

After [deployment](SETUP.md), sign in to UptimeRobot, add an HTTP(S) monitor pointing at `https://YOUR-QUICKSERVE-DOMAIN/api/health`, choose the available interval, and configure a notification contact. Verify a successful check. Show uptime, response time history, and the alert/status report. A controlled downtime alert may use an authorized disposable test URL or prepared evidence; do not take the public classroom website offline. The monitor's polling interval means notifications are not instantaneous. For Vercel Analytics/Speed Insights, enable their dashboard features and generate test visits; real-user data may take time to populate.

## Local: real Prometheus and Grafana

Use a local secure application with a working **test** Supabase project (not production data). Install Docker Engine/Desktop and Compose. In this project run `npm install` and `npm run build`. Use a single Next production process for shared in-memory counters (not multiple serverless instances).

1. Generate a random token: `node -e "process.stdout.write(require('crypto').randomBytes(32).toString('hex'))" > .metrics-token`. The file is ignored by Git. Copy its contents to `METRICS_TOKEN` in `.env.local`, and set `LOCAL_DEMO_ENABLED=true`. Keep the token private; make it readable by the Prometheus container (for a local-only lab, `chmod 644 .metrics-token` if necessary). Create an ignored `.env` file with `GRAFANA_PASSWORD=YOUR_UNIQUE_LOCAL_PASSWORD`. No values belong in Git.
2. Start Next: `npm run start -- --hostname 0.0.0.0`. Docker needs to reach the host; use an isolated/trusted network, firewall port 3000 from other devices, and do not use tunnels. Keep the app's origin `http://localhost:3000` for browser actions. On Linux host gateway mapping is provided in Compose. On Docker Desktop the same hostname normally resolves to the host. Verify `http://localhost:3000/api/health` returns 200 before continuing.
3. Run `docker compose config` then `docker compose up -d`. Open Prometheus at http://localhost:9090/targets; both jobs should be UP. A successful scrape (`up`) is different from a successful health probe (`probe_success`). In Grafana at http://localhost:3001, sign in as `admin` using the password configured above. Open **QuickServe Lite / Local operations**. Provisioned data source URL is `http://prometheus:9090` inside the Docker network. No manual copying of analytics values.
4. Use QuickServe normally: login, order, review, update status. Wait for at least two 5-second samples. Inspect real graphs and logs. For manual teaching: add a Grafana panel, select Prometheus, enter `probe_duration_seconds{job="quickserve-health"}` and select seconds.

## Controlled local incident

In a second Bash terminal, run:

```sh
TOKEN=$(cat .metrics-token)
curl -s -X POST -H "Authorization: Bearer $TOKEN" 'http://localhost:3000/api/demo?mode=slow'
# Place an order normally; it will take about 1.5 seconds longer.
# Generate one additional measured demo operation:
curl -s -X POST -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/demo
curl -s -X POST -H "Authorization: Bearer $TOKEN" 'http://localhost:3000/api/demo?mode=failed'
# Try an order. It is not written. Health returns 503; the alert fires after its configured duration.
curl -i http://localhost:3000/api/health
curl -s -X POST -H "Authorization: Bearer $TOKEN" 'http://localhost:3000/api/demo?mode=healthy'
```

In Prometheus `/alerts`, see pending/firing/recovered states. These are alert evaluations, not email notifications; UptimeRobot can provide the actual notification demonstration. The mode is explicitly controlled/simulated; resulting local latency, health status and operation counters are **measured**. No real attack is needed. UptimeRobot monitors the hosted version, so it will not see this local failure. Compare environments separately.

## Understand the graphs

| Metric | Source / caveat |
|---|---|
| Availability | Mean of blackbox health probe success in 5 min window; missing samples are gaps, not automatically counted as downtime. |
| Response time | Blackbox request duration; operation average uses instrumented action duration. |
| Error rate | 5xx-style instrumented operation outcomes divided by total operations; not all HTTP requests. |
| Throughput | Completed instrumented operations/sec, not all page views. |
| CPU/RSS | Local Node process only; 100% CPU means one core, RSS is memory bytes. |
| Failed logins | Count of denied auth outcomes; not proof of an attack. |

Health checks query the reviews table to verify database read availability, not all possible dependencies. Terminal JSON logs show operation, status and duration, no passwords or identities. A trace would follow a request across components; full distributed tracing is outside this scope.

Stop monitoring with `docker compose down` and stop Next. The Prometheus/Grafana volumes persist. Keep all demo credentials local. No external notifications from Grafana are assumed.
