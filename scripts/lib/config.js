// Shared config + SLOs for every k6 scenario.
export const BASE_URL = __ENV.BASE_URL || "http://localhost:3000";

// Service level objectives, enforced as k6 thresholds. A breach fails the run
// (non-zero exit), which fails CI - the performance release gate.
export const thresholds = {
  http_req_failed: ["rate<0.01"], // < 1% errors
  http_req_duration: ["p(95)<500"], // 95th percentile under 500ms
  checks: ["rate>0.99"], // > 99% of functional checks pass
};
