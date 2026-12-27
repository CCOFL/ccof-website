/**
 * Everyday Essentials registry: the extended registry_click event (fixed
 * placement label alongside the registry name; founder scope decision
 * 2026-12-27). Run with `npm test` (node --test, native TypeScript
 * stripping, zero dependencies). The banner's verbatim copy itself lives in
 * site.ts, which node --test cannot import (site.ts's extensionless
 * `./partnerRequest` import only resolves under the bundler); the copy is
 * enforced by scripts/check-copy.mjs and deploy-preview review instead.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { trackRegistryClick } from "./analytics.ts";

test("registry click fires gtag with registry and fixed placement label", () => {
  const calls: unknown[][] = [];
  const g = globalThis as { window?: { gtag?: (...args: unknown[]) => void } };
  const hadWindow = "window" in globalThis;
  g.window = { gtag: (...args: unknown[]) => calls.push(args) };
  try {
    trackRegistryClick("everyday", "banner");
  } finally {
    if (!hadWindow) delete g.window;
  }
  assert.deepEqual(calls, [
    ["event", "registry_click", { registry: "everyday", placement: "banner" }],
  ]);
});

test("registry click without a placement sends the registry name alone", () => {
  const calls: unknown[][] = [];
  const g = globalThis as { window?: { gtag?: (...args: unknown[]) => void } };
  const hadWindow = "window" in globalThis;
  g.window = { gtag: (...args: unknown[]) => calls.push(args) };
  try {
    trackRegistryClick("everyday");
  } finally {
    if (!hadWindow) delete g.window;
  }
  assert.deepEqual(calls, [
    ["event", "registry_click", { registry: "everyday" }],
  ]);
});

test("registry click with placement is a no-op without gtag", () => {
  const g = globalThis as { window?: { gtag?: (...args: unknown[]) => void } };
  const hadWindow = "window" in globalThis;
  g.window = {};
  try {
    assert.doesNotThrow(() => trackRegistryClick("everyday", "ways-to-give"));
  } finally {
    if (!hadWindow) delete g.window;
  }
});
