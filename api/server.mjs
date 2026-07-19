// Zero-dependency target API for the performance suite. Fast, in-memory, and
// deterministic so k6 and JMeter measure the test rig, not a flaky upstream.
import { createServer } from "node:http";

const PORT = Number(process.env.PORT) || 3000;

const PRODUCTS = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: Number((5 + i * 1.5).toFixed(2)),
}));

const send = (res, status, body) => {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
};

const server = createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const parts = url.pathname.split("/").filter(Boolean);

  if (req.method === "GET" && url.pathname === "/health") {
    return send(res, 200, { status: "ok" });
  }
  if (req.method === "GET" && url.pathname === "/api/products") {
    return send(res, 200, PRODUCTS);
  }
  if (
    req.method === "GET" &&
    parts[0] === "api" &&
    parts[1] === "products" &&
    parts[2]
  ) {
    const product = PRODUCTS.find((p) => p.id === Number(parts[2]));
    return product
      ? send(res, 200, product)
      : send(res, 404, { error: "not found" });
  }
  if (req.method === "POST" && url.pathname === "/api/checkout") {
    return send(res, 200, {
      orderId: Math.floor(Number(url.searchParams.get("n")) || 1),
      status: "confirmed",
    });
  }
  return send(res, 404, { error: "not found" });
});

server.listen(PORT, () =>
  console.log(`target API on http://localhost:${PORT}`),
);
