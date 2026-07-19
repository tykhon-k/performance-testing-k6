// Smoke: minimal load to prove the system and the script both work.
import http from "k6/http";
import { check, sleep } from "k6";
import { BASE_URL, thresholds } from "./lib/config.js";

export const options = {
  vus: 1,
  iterations: 10,
  thresholds,
};

export default function () {
  const list = http.get(`${BASE_URL}/api/products`);
  check(list, {
    "products: status 200": (r) => r.status === 200,
    "products: non-empty": (r) => r.json().length > 0,
  });

  const health = http.get(`${BASE_URL}/health`);
  check(health, { "health: ok": (r) => r.json("status") === "ok" });

  sleep(0.1);
}
