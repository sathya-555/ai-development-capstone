const test = require("node:test");
const assert = require("node:assert/strict");
const { validateSettings } = require("../script.js");

test("requires both a name and an email address", () => {
  assert.deepEqual(validateSettings({ name: "", email: "" }), {
    name: "Enter your name.",
    email: "Enter your email address.",
  });
});

test("treats whitespace-only required fields as empty", () => {
  assert.deepEqual(validateSettings({ name: "   ", email: "  " }), {
    name: "Enter your name.",
    email: "Enter your email address.",
  });
});

test("rejects malformed email addresses", () => {
  const result = validateSettings({ name: "Alex", email: "alex.example.com" });

  assert.equal(result.name, undefined);
  assert.equal(
    result.email,
    "Enter a valid email address, such as name@example.com.",
  );
});

test("accepts a name and a valid email address", () => {
  assert.deepEqual(
    validateSettings({ name: " Alex ", email: " alex@example.com " }),
    {},
  );
});
