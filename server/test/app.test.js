import assert from "node:assert/strict";
import { once } from "node:events";
import test, { after, before } from "node:test";
import { createApp } from "../src/app.js";

const app = createApp({
  clientOrigins: ["http://localhost:5173"],
  trustProxy: false,
});
let server;
let baseUrl;

before(async () => {
  server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test("health endpoint reports API readiness", async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("customer login validates request bodies", async () => {
  const response = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: "invalid", password: "password" }),
  });

  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /check the submitted details/i);
});

test("admin profile endpoint requires authentication", async () => {
  const response = await fetch(`${baseUrl}/api/admin/auth/me`);
  assert.equal(response.status, 401);
});

test("public admin signup is not available", async () => {
  const response = await fetch(`${baseUrl}/api/admin/auth/signup`, { method: "POST" });
  assert.equal(response.status, 404);
});

test("customer orders require authentication", async () => {
  const response = await fetch(`${baseUrl}/api/orders/mine`);
  assert.equal(response.status, 401);
});

test("CORS rejects origins outside the configured allowlist", async () => {
  const response = await fetch(`${baseUrl}/api/health`, {
    headers: { origin: "https://untrusted.example" },
  });
  assert.equal(response.status, 403);
});
