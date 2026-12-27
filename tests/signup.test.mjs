import test from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/signup/route.ts";

test("POST /api/signup returns 200 and ok: true for a valid payload", async () => {
  const request = new Request("http://localhost:3000/api/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: "Ada Lovelace",
      email: "ada@example.com",
      password: "securepassword123",
    }),
  });

  const response = await POST(request);
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.ok, true);
  assert.deepEqual(data.user, {
    name: "Ada Lovelace",
    email: "ada@example.com",
  });
});
