// Stress: push past expected peak to find the breaking point.
// Not run in CI by default (heavier); run locally with:
//   k6 run scripts/stress.js
import http from "k6/http";
import { check } from "k6";
import { BASE_URL } from "./lib/config.js";

export const options = {
  stages: [
    { duration: "30s", target: 50 },
    { duration: "1m", target: 100 },
    { duration: "30s", target: 200 },
    { duration: "30s", target: 0 },
  ],
  thresholds: {
    // Looser here: stress tests explore failure, they do not gate on it.
    http_req_duration: ["p(95)<2000"],
  },
};

export default function () {
  const res = http.get(`${BASE_URL}/api/products`);
  check(res, { "status 200": (r) => r.status === 200 });
}
