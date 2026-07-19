// Soak: modest load held for a long time to surface leaks and slow drift.
// Not run in CI (duration). Run locally with:
//   k6 run scripts/soak.js
import http from "k6/http";
import { check, sleep } from "k6";
import { BASE_URL, thresholds } from "./lib/config.js";

export const options = {
  stages: [
    { duration: "2m", target: 20 },
    { duration: "3h", target: 20 },
    { duration: "2m", target: 0 },
  ],
  thresholds,
};

export default function () {
  const res = http.get(`${BASE_URL}/api/products`);
  check(res, { "status 200": (r) => r.status === 200 });
  sleep(1);
}
