// Run against a disposable local database only: this test creates an account.
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

const base = new URL(process.env.SMOKE_API_URL || "http://127.0.0.1:5000/api/");
assert(["127.0.0.1", "localhost", "[::1]"].includes(base.hostname),
  "Run the smoke test against a disposable local instance.");
assert.equal(process.env.SMOKE_DISPOSABLE_DB, "yes",
  "Set SMOKE_DISPOSABLE_DB=yes only for a disposable database.");
if (!base.pathname.endsWith("/")) base.pathname += "/";

async function request(path, status, { method = "GET", token, body } = {}) {
  const headers = new Headers();
  if (token) headers.set("Authorization", "Bearer " + token);
  if (body) headers.set("Content-Type", "application/json");
  const response = await fetch(new URL(path, base), {
    method, headers, body: body && JSON.stringify(body), signal: AbortSignal.timeout(10000),
  });
  assert.equal(response.status, status, method + " " + path);
  return status === 204 ? undefined : response.json();
}

await request("health", 200);
const credentials = { email: randomUUID() + "@example.test", password: randomUUID() };
await request("auth/register", 201, { method: "POST", body: { name: "Smoke test", ...credentials } });
const { token } = await request("auth/login", 200, { method: "POST", body: credentials });
const saved = await request("problems", 201, { method: "POST", token, body: {
  title: "Two Sum", platform: "LeetCode", difficulty: "Easy", tags: ["arrays"],
} });
await request("problems/" + saved.id, 200, { method: "PATCH", token, body: { status: "Solved" } });
const problems = await request("problems", 200, { token });
assert.equal(problems.find(({ id }) => id === saved.id)?.status, "Solved");
const dashboard = await request("dashboard", 200, { token });
assert.deepEqual(dashboard, { total: 1, solved: 1, easy: 1, medium: 0, hard: 0 });
await request("problems/" + saved.id, 204, { method: "DELETE", token });
assert.deepEqual(await request("problems", 200, { token }), []);
console.log("PASS: register, sign in, create, update, read back, dashboard, and delete");
