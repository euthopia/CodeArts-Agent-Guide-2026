/**
 * Unit tests for validateLookup() in assets/js/track-order.js (lines 112-132).
 *
 * The source is a browser IIFE that does not export its internals. To test the
 * function without modifying the shipped file, the source text is loaded and a
 * single line is appended inside the IIFE that exposes the pure helpers onto
 * the vm sandbox. A minimal `document` stub keeps the IIFE's bootstrap inert.
 *
 * Run with:  node --test tests/track-order.validateLookup.test.js
 */
"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const SOURCE_PATH = path.join(__dirname, "..", "assets", "js", "track-order.js");

function loadInternals() {
  const source = fs.readFileSync(SOURCE_PATH, "utf8");

  const injected =
    "  globalThis.__TRACK_ORDER_INTERNALS__ = {" +
    " validateLookup: validateLookup," +
    " isWellFormedOrderNumber: isWellFormedOrderNumber," +
    " isPlausibleEmail: isPlausibleEmail," +
    " MESSAGES: MESSAGES" +
    " };\n})();\n";

  const instrumented = source.replace(/\}\)\(\);\s*$/, injected);
  if (instrumented === source) {
    throw new Error("Failed to instrument track-order.js: IIFE terminator not found.");
  }

  const sandbox = {
    document: {
      readyState: "loading",
      addEventListener() {},
    },
  };
  sandbox.globalThis = sandbox;

  vm.createContext(sandbox);
  vm.runInContext(instrumented, sandbox, { filename: SOURCE_PATH });

  const internals = sandbox.__TRACK_ORDER_INTERNALS__;
  if (!internals || typeof internals.validateLookup !== "function") {
    throw new Error("Failed to expose validateLookup from track-order.js.");
  }
  return internals;
}

const { validateLookup, MESSAGES } = loadInternals();

test("validateLookup: undefined input -> both required errors, not well formed", () => {
  const outcome = validateLookup(undefined);
  assert.equal(outcome.orderNumberError, MESSAGES.orderRequired);
  assert.equal(outcome.emailError, MESSAGES.emailRequired);
  assert.equal(outcome.wellFormed, false);
});

test("validateLookup: null input -> both required errors, not well formed", () => {
  const outcome = validateLookup(null);
  assert.equal(outcome.orderNumberError, MESSAGES.orderRequired);
  assert.equal(outcome.emailError, MESSAGES.emailRequired);
  assert.equal(outcome.wellFormed, false);
});

test("validateLookup: empty object -> both required errors, not well formed", () => {
  const outcome = validateLookup({});
  assert.equal(outcome.orderNumberError, MESSAGES.orderRequired);
  assert.equal(outcome.emailError, MESSAGES.emailRequired);
  assert.equal(outcome.wellFormed, false);
});

test("validateLookup: missing order number (valid email) -> order required only", () => {
  const outcome = validateLookup({ orderNumber: "", email: "elena.m@example.com" });
  assert.equal(outcome.orderNumberError, MESSAGES.orderRequired);
  assert.equal(outcome.emailError, "");
  assert.equal(outcome.wellFormed, false);
});

test("validateLookup: missing email (valid order) -> email required only", () => {
  const outcome = validateLookup({ orderNumber: "LH-482913", email: "" });
  assert.equal(outcome.orderNumberError, "");
  assert.equal(outcome.emailError, MESSAGES.emailRequired);
  assert.equal(outcome.wellFormed, false);
});

test("validateLookup: whitespace-only fields count as empty -> both required", () => {
  const outcome = validateLookup({ orderNumber: "    ", email: "   " });
  assert.equal(outcome.orderNumberError, MESSAGES.orderRequired);
  assert.equal(outcome.emailError, MESSAGES.emailRequired);
  assert.equal(outcome.wellFormed, false);
});

test("validateLookup: malformed order number (valid email) -> order format error only", () => {
  const outcome = validateLookup({ orderNumber: "ABC123", email: "elena.m@example.com" });
  assert.equal(outcome.orderNumberError, MESSAGES.orderFormat);
  assert.equal(outcome.emailError, "");
  assert.equal(outcome.wellFormed, false);
});

test("validateLookup: order number with wrong digit count -> order format error", () => {
  const outcome = validateLookup({ orderNumber: "LH-12345", email: "elena.m@example.com" });
  assert.equal(outcome.orderNumberError, MESSAGES.orderFormat);
  assert.equal(outcome.emailError, "");
  assert.equal(outcome.wellFormed, false);
});

test("validateLookup: valid order number, malformed email -> email format error only", () => {
  const outcome = validateLookup({ orderNumber: "LH-482913", email: "not-an-email" });
  assert.equal(outcome.orderNumberError, "");
  assert.equal(outcome.emailError, MESSAGES.emailFormat);
  assert.equal(outcome.wellFormed, false);
});

test("validateLookup: email with internal whitespace -> email format error", () => {
  const outcome = validateLookup({ orderNumber: "LH-482913", email: "a b@example.com" });
  assert.equal(outcome.orderNumberError, "");
  assert.equal(outcome.emailError, MESSAGES.emailFormat);
  assert.equal(outcome.wellFormed, false);
});

test("validateLookup: both malformed -> order format error wins, email error stays empty", () => {
  const outcome = validateLookup({ orderNumber: "NOPE", email: "bad" });
  assert.equal(outcome.orderNumberError, MESSAGES.orderFormat);
  assert.equal(outcome.emailError, "");
  assert.equal(outcome.wellFormed, false);
});

test("validateLookup: both valid -> well formed with no errors", () => {
  const outcome = validateLookup({ orderNumber: "LH-482913", email: "elena.m@example.com" });
  assert.equal(outcome.orderNumberError, "");
  assert.equal(outcome.emailError, "");
  assert.equal(outcome.wellFormed, true);
});

test("validateLookup: surrounding whitespace is trimmed before validation -> well formed", () => {
  const outcome = validateLookup({ orderNumber: "  LH-482913  ", email: "  Elena.M@Example.com  " });
  assert.equal(outcome.orderNumberError, "");
  assert.equal(outcome.emailError, "");
  assert.equal(outcome.wellFormed, true);
});

test("validateLookup: order pattern is case-insensitive -> lowercase order is well formed", () => {
  const outcome = validateLookup({ orderNumber: "lh-603418", email: "priya.r@example.com" });
  assert.equal(outcome.orderNumberError, "");
  assert.equal(outcome.emailError, "");
  assert.equal(outcome.wellFormed, true);
});

test("validateLookup: numeric order number is coerced to string -> order format error", () => {
  const outcome = validateLookup({ orderNumber: 123456, email: "elena.m@example.com" });
  assert.equal(outcome.orderNumberError, MESSAGES.orderFormat);
  assert.equal(outcome.emailError, "");
  assert.equal(outcome.wellFormed, false);
});

test("validateLookup: extra input properties do not affect the result", () => {
  const outcome = validateLookup({
    orderNumber: "LH-517240",
    email: "marcus.t@example.com",
    unexpected: "ignored",
  });
  assert.equal(outcome.orderNumberError, "");
  assert.equal(outcome.emailError, "");
  assert.equal(outcome.wellFormed, true);
});