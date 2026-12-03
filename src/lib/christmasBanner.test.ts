/**
 * Boundary tests for the Christmas banner window, plus the registry click
 * event. Run with `npm test` (node --test, native TypeScript stripping,
 * zero dependencies). Late-November and December dates in America/New_York
 * are EST (UTC-5), so each case is pinned via its UTC equivalent.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  isChristmasBannerWindow,
  isChristmasRegistryClosed,
} from "./christmasBanner.ts";
import { trackRegistryClick } from "./analytics.ts";

test("one minute before November 30, 2026 Eastern is outside the window", () => {
  // Nov 29 2026 23:59 ET == Nov 30 04:59 UTC
  assert.equal(isChristmasBannerWindow(new Date("2026-11-30T04:59:00Z")), false);
});

test("midnight Eastern on November 30, 2026 shows the banner (early start)", () => {
  // Nov 30 2026 00:00 ET == 05:00 UTC
  assert.equal(isChristmasBannerWindow(new Date("2026-11-30T05:00:00Z")), true);
});

test("midnight Eastern on December 1, 2026 shows the banner", () => {
  // Dec 1 2026 00:00 ET == 05:00 UTC
  assert.equal(isChristmasBannerWindow(new Date("2026-12-01T05:00:00Z")), true);
});

test("mid-window, December 6, 2026 shows the banner", () => {
  assert.equal(isChristmasBannerWindow(new Date("2026-12-06T17:00:00Z")), true);
});

test("the last Eastern minute of December 12, 2026 shows the banner", () => {
  // Dec 12 2026 23:59 ET == Dec 13 04:59 UTC
  assert.equal(isChristmasBannerWindow(new Date("2026-12-13T04:59:00Z")), true);
});

test("midnight Eastern on December 13, 2026 hides the banner", () => {
  // Dec 13 2026 00:00 ET == 05:00 UTC
  assert.equal(isChristmasBannerWindow(new Date("2026-12-13T05:00:00Z")), false);
});

test("December of a later year stays hidden (year-pinned)", () => {
  assert.equal(isChristmasBannerWindow(new Date("2027-12-05T17:00:00Z")), false);
});

test("before December 13, 2026 Eastern the registry does not read closed", () => {
  // Dec 12 2026 23:59 ET == Dec 13 04:59 UTC (registry's last minute)
  assert.equal(isChristmasRegistryClosed(new Date("2026-12-13T04:59:00Z")), false);
  assert.equal(isChristmasRegistryClosed(new Date("2026-11-15T17:00:00Z")), false);
});

test("midnight Eastern on December 13, 2026 the registry reads closed", () => {
  // Dec 13 2026 00:00 ET == 05:00 UTC
  assert.equal(isChristmasRegistryClosed(new Date("2026-12-13T05:00:00Z")), true);
});

test("late December 2026 stays closed", () => {
  assert.equal(isChristmasRegistryClosed(new Date("2026-12-25T17:00:00Z")), true);
});

test("every later year reads closed (the page is a permanent record)", () => {
  assert.equal(isChristmasRegistryClosed(new Date("2027-06-15T12:00:00Z")), true);
  assert.equal(isChristmasRegistryClosed(new Date("2030-12-01T12:00:00Z")), true);
});

test("registry click fires gtag with the event name and fixed label", () => {
  const calls: unknown[][] = [];
  const g = globalThis as { window?: { gtag?: (...args: unknown[]) => void } };
  const hadWindow = "window" in globalThis;
  g.window = { gtag: (...args: unknown[]) => calls.push(args) };
  try {
    trackRegistryClick("christmas");
  } finally {
    if (!hadWindow) delete g.window;
  }
  assert.deepEqual(calls, [["event", "registry_click", { registry: "christmas" }]]);
});

test("registry click is a no-op without gtag (preview and local)", () => {
  const g = globalThis as { window?: { gtag?: (...args: unknown[]) => void } };
  const hadWindow = "window" in globalThis;
  g.window = {};
  try {
    assert.doesNotThrow(() => trackRegistryClick("christmas"));
  } finally {
    if (!hadWindow) delete g.window;
  }
});
