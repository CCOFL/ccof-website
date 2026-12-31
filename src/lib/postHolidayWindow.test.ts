import { test } from "node:test";
import assert from "node:assert/strict";
import { isPostHolidayWindow } from "./postHolidayWindow.ts";

test("December 25 Eastern is before the window", () => {
  assert.equal(isPostHolidayWindow(new Date("2026-12-25T17:00:00Z")), false);
});

test("the window opens December 26 at midnight Eastern", () => {
  assert.equal(isPostHolidayWindow(new Date("2026-12-26T05:00:00Z")), true);
});

test("January 31 at 11:59 PM Eastern is still inside", () => {
  assert.equal(isPostHolidayWindow(new Date("2027-02-01T04:59:00Z")), true);
});

test("February 1 at midnight Eastern closes the window", () => {
  assert.equal(isPostHolidayWindow(new Date("2027-02-01T05:00:00Z")), false);
});

test("the window recurs the following December", () => {
  assert.equal(isPostHolidayWindow(new Date("2027-12-27T17:00:00Z")), true);
});
