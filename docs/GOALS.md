# Goals and acceptance criteria

The instructor's [guidelines](reference/lesson-7.md) are the source of truth. The website is a teaching vehicle, not a graded restaurant product.

| Topic | Evidence to prepare |
|---|---|
| 1. Application monitoring | Real local Grafana panels: availability, response, error rate, throughput, process CPU/RSS; normal and abnormal comparison, two indicators and investigation. Explain logs, metrics, traces (trace concept, not a distributed trace integration). |
| 2. Tools | Discuss all three required tools. Show at least one actual tool, its data, status/dashboard, alert and response. UptimeRobot and local Prometheus/Grafana supported. |
| 3. Risks | SQL injection, XSS, access control: unsafe example, impact, correction and verification. Discuss DoS and development/delivery security. |
| 4. Secure delivery | Env versus hard-coded dummy secret; dependency and container image checks; backup contents/frequency/storage/test; RTO/RPO. |
| 5. Incident | Detect, investigate, contain, recover, verify, review. Failed orders, slow response, suspicious login failures, stale backup, at least two preventive measures. |

Success means the group can explain each operation, demonstrate normal and abnormal behavior, and distinguish measured evidence from simulation. Slides, three knowledge-check questions with answers, activity and demo outline are separate deliverables. The detailed guide says submit at least one day before the presentation.
