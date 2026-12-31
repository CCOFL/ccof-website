/**
 * Boundary tests for the Pave the Way closed swap. Run with `npm test`
 * (node --test, native TypeScript stripping, zero dependencies). New
 * Year's Eve and Day in America/New_York are EST (UTC-5), so each case is
 * pinned via its UTC equivalent.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { isPaveTheWayClosed } from "./paveTheWay.ts";

test("mid-December 2026 reads open", () => {
  assert.equal(isPaveTheWayClosed(new Date("2026-12-15T17:00:00Z")), false);
});

test("the last Eastern minute of December 31, 2026 reads open", () => {
  // Dec 31 2026 23:59 ET == Jan 1 2027 04:59 UTC
  assert.equal(isPaveTheWayClosed(new Date("2027-01-01T04:59:00Z")), false);
});

test("midnight Eastern on January 1, 2027 reads closed", () => {
  // Jan 1 2027 00:00 ET == 05:00 UTC
  assert.equal(isPaveTheWayClosed(new Date("2027-01-01T05:00:00Z")), true);
});

test("later years stay closed; the campaign never reopens", () => {
  assert.equal(isPaveTheWayClosed(new Date("2028-06-15T12:00:00Z")), true);
});
