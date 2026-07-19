# performance-testing-k6

[![CI](https://github.com/tykhon-k/performance-testing-k6/actions/workflows/ci.yml/badge.svg)](https://github.com/tykhon-k/performance-testing-k6/actions/workflows/ci.yml)

Performance testing as a **release gate**, not a one-off experiment. k6 scenarios (smoke / load / stress / soak) plus a JMeter plan, run against a deterministic local target and gated on SLO thresholds - so a latency or error-rate regression fails CI like any other test.

## SLOs (the gate)

Defined once in `scripts/lib/config.js` and enforced as k6 thresholds:

- `http_req_failed` &lt; 1%
- `http_req_duration` p(95) &lt; 500ms
- functional `checks` &gt; 99% pass

A breach makes k6 exit non-zero, which fails the build.

## Scenarios

| Script | Shape | In CI |
| --- | --- | --- |
| `scripts/smoke.js` | 1 VU, 10 iterations - proves the rig works | yes |
| `scripts/load.js` | ramp to 10 VUs, hold, ramp down | yes (gated on SLOs) |
| `scripts/stress.js` | ramp to 200 VUs to find the breaking point | local only |
| `scripts/soak.js` | 20 VUs held for hours to surface leaks | local only |

`jmeter/bookstore-plan.jmx` covers the same endpoint from JMeter; CI runs it non-GUI and fails on any errored sample.

## Target under test

`api/server.mjs` is a zero-dependency in-memory API (`/health`, `/api/products`, `/api/products/:id`, `/api/checkout`). Deterministic, so the numbers measure the test rig and thresholds - not a flaky upstream.

## Run it

```bash
# terminal 1
npm run api

# terminal 2 (needs k6 installed: https://k6.io/docs/get-started/installation/)
npm run smoke
npm run load
make stress          # heavier, local only
make soak            # long, local only

# JMeter (needs JMeter on PATH)
make jmeter
```

Lint: `npm run lint`.

## CI

Three jobs: `lint` (ESLint), `k6` (install k6 → start API → smoke → load with SLO thresholds), and `jmeter` (install JMeter → start API → run the plan non-GUI → fail on any errored sample, upload the `.jtl`).
