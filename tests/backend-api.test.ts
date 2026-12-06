import assert from "node:assert/strict";
import { test } from "node:test";
import { z } from "zod";
import { ApiError, assertSameOrigin, readJson } from "../src/lib/api";
import { newsletterSchema } from "../src/lib/validation";

test("same-origin mutation requests are accepted", () => {
  const request = new Request("https://store.example/api/cart", {
    method: "POST",
    headers: { origin: "https://store.example" },
  });

  assert.doesNotThrow(() => assertSameOrigin(request));
});

test("cross-origin and origin-less mutation requests are rejected", () => {
  for (const origin of ["https://attacker.example", null]) {
    const headers = origin ? { origin } : undefined;
    const request = new Request("https://store.example/api/cart", {
      method: "POST",
      headers,
    });

    assert.throws(
      () => assertSameOrigin(request),
      (error: unknown) => error instanceof ApiError && error.status === 403,
    );
  }
});

test("JSON input is parsed and validated", async () => {
  const request = new Request("https://store.example/api/test", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ quantity: 2 }),
  });

  assert.deepEqual(await readJson(request, z.object({ quantity: z.number() })), {
    quantity: 2,
  });
});

test("JSON input rejects unsupported media types", async () => {
  const request = new Request("https://store.example/api/test", {
    method: "POST",
    headers: { "content-type": "text/plain" },
    body: "{}",
  });

  await assert.rejects(
    readJson(request, z.object({})),
    (error: unknown) => error instanceof ApiError && error.status === 415,
  );
});

test("JSON input rejects malformed and oversized request bodies", async () => {
  const malformed = new Request("https://store.example/api/test", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{",
  });
  const oversized = new Request("https://store.example/api/test", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: `"${"x".repeat(32 * 1024)}"`,
  });

  await assert.rejects(
    readJson(malformed, z.unknown()),
    (error: unknown) => error instanceof ApiError && error.status === 400,
  );
  await assert.rejects(
    readJson(oversized, z.unknown()),
    (error: unknown) => error instanceof ApiError && error.status === 413,
  );
});

test("newsletter signups require an address and explicit consent", () => {
  assert.equal(
    newsletterSchema.safeParse({
      email: "customer@example.com",
      consent: true,
    }).success,
    true,
  );
  assert.equal(
    newsletterSchema.safeParse({
      email: "customer@example.com",
      consent: false,
    }).success,
    false,
  );
});
