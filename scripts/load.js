// Load: ramp to a steady concurrency and hold, asserting the SLOs hold up.
import http from "k6/http";
import { check, sleep } from "k6";
import { BASE_URL, thresholds } from "./lib/config.js";

export const options = {
  stages: [
    { duration: "10s", target: 10 }, // ramp up
    { duration: "20s", target: 10 }, // steady state
    { duration: "5s", target: 0 }, // ramp down
  ],
  thresholds,
};

export default function () {
  const list = http.get(`${BASE_URL}/api/products`);
  check(list, { "list 200": (r) => r.status === 200 });

  const id = (__VU % 25) + 1;
  const detail = http.get(`${BASE_URL}/api/products/${id}`);
  check(detail, { "detail 200": (r) => r.status === 200 });

  const checkout = http.post(`${BASE_URL}/api/checkout?n=${__ITER}`);
  check(checkout, {
    "checkout confirmed": (r) => r.json("status") === "confirmed",
  });

  sleep(0.5);
}
