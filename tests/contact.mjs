import { test } from "node:test";
import assert from "node:assert/strict";
import contact from "../api/contact.js";
Object.assign(process.env, {
  CONTACT_FROM: "from@example.org",
  CONTACT_TO: "to@example.org",
  TURNSTILE_SECRET_KEY: "test",
  RESEND_API_KEY: "test",
});
const body = {
  name: "Example",
  email: "visitor@example.org",
  message: "I need a new website.",
  service: "",
  "cf-turnstile-response": "test",
};
async function call(override = {}, method = "POST") {
  let status;
  await contact(
    {
      body: { ...body, ...override },
      method,
      headers: { "content-type": "application/json" },
    },
    {
      status(n) {
        status = n;
        return { json: (obj) => assert.equal(obj.ok, n === 200) };
      },
    },
  );
  return status;
}
test("reject invalid requests before contacting providers", async (t) => {
  const fn = t.mock.method(globalThis, "fetch", () => {
    throw new Error();
  });
  assert.equal(await call({}, "GET"), 405);
  for (const b of [
    { email: "invalid" },
    { message: "   " },
    { name: [] },
    { "cf-turnstile-response": "" },
  ])
    assert.equal(await call(b), 400);
  assert.equal(fn.mock.calls.length, 0);
});
test("reject failed challenge", async (t) => {
  const fn = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ success: false }),
  );
  assert.equal(await call(), 403);
  assert.equal(fn.mock.calls.length, 1);
});
test("only acknowledge accepted email and keep recipient server-side", async (t) => {
  let ok = false;
  t.mock.method(globalThis, "fetch", async (url, init) => {
    if (url.includes("turnstile")) return Response.json({ success: true });
    assert.equal(JSON.parse(init.body).to[0], "to@example.org");
    return Response.json(ok ? { id: "abc" } : { error: true }, {
      status: ok ? 200 : 422,
    });
  });
  assert.equal(await call(), 502);
  ok = true;
  assert.equal(await call({ to: "other@example.org" }), 200);
});
