---
name: performance-load-testing
description: Plan and run load, stress, spike, and soak tests (k6, JMeter, Locust, Artillery) and interpret latency percentiles and bottlenecks. Use when the user asks how many users the system can handle, wants load tests, performance baselines, capacity planning, or to find bottlenecks before launch.
---

# Performance & Load Testing

## Test types
| Type | Goal |
|---|---|
| Smoke | script works, system up |
| Load | expected peak traffic behavior |
| Stress | find breaking point and recovery |
| Spike | sudden surge (sales, campaigns) |
| Soak | hours-long run to find leaks/degradation |

## Plan
1. Define **SLOs**: e.g. p95 < 300ms, error rate < 1%, throughput X req/s.
2. Model realistic workload from production analytics: endpoint mix, think time, data variety, auth.
3. Use a production-like environment and dataset size; isolate load generator.
4. Ramp up gradually; hold; ramp down. Run repeatedly for baseline comparison.

## k6 example
```js
import http from 'k6/http'; import { check, sleep } from 'k6';
export const options = {
  stages: [{ duration: '2m', target: 100 }, { duration: '5m', target: 100 }, { duration: '1m', target: 0 }],
  thresholds: { http_req_duration: ['p(95)<300'], http_req_failed: ['rate<0.01'] },
};
export default function () {
  const r = http.get('https://staging.example.com/api/products');
  check(r, { 'status 200': (x) => x.status === 200 });
  sleep(1);
}
```

## Read results
Use percentiles (p50/p95/p99), not averages. Watch error rate, throughput, saturation: CPU, memory, DB connections, locks, slow queries, GC, queue depth, network. Find the first bottleneck, fix, retest.

## Gate in CI
Run a short smoke/perf check per release with thresholds that fail the build; full load test before major launches.
