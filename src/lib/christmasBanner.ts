/**
 * Homepage Christmas registry banner: copy and date window.
 *
 * Copy is founder-approved verbatim (2026-11-29) and renders as
 * `message` + one space + `linkText` + " →". Links the Christmas registry
 * ONLY (the everyday registry is WALMART_REGISTRY in site.ts, a different
 * list with its own placements).
 */
export const CHRISTMAS_REGISTRY = {
  message:
    "This Christmas, help a local child open something chosen just for them.",
  linkText: "Shop our Christmas list",
  href: "https://www.walmart.com/registry/RR/e10e3446-51e8-4a5c-816e-76a7396c4a0b",
  ariaLabel: "Shop our Christmas list on Walmart (opens in a new tab)",
} as const;

/**
 * True only while the America/New_York calendar date is November 30 through
 * December 12, 2026: the banner appears at midnight Eastern on November 30
 * (start moved up from December 1 by founder decision, 2026-11-30) and is
 * gone from midnight Eastern on December 13. Same mechanism and timezone
 * handling as isDecemberMatchWindow (decemberMatch.ts), and year-pinned for
 * the same reason: a seasonal banner must never resurrect in a later year
 * without a fresh decision.
 */
export function isChristmasBannerWindow(now: Date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const get = (type: "year" | "month" | "day") =>
    Number(parts.find((p) => p.type === type)?.value);
  return (
    get("year") === 2026 &&
    ((get("month") === 11 && get("day") === 30) ||
      (get("month") === 12 && get("day") <= 12))
  );
}

/**
 * True once the America/New_York calendar date is PAST December 12, 2026
 * (the registry's last day), i.e. from midnight Eastern on December 13.
 * Used by the November 2026 newsletter page to swap the Christmas-list card
 * for its closed message. Unlike isChristmasBannerWindow, every LATER year
 * also reads closed: the newsletter page is a permanent record and the 2026
 * registry never reopens, so the closed message must hold in 2027 and
 * beyond.
 */
export function isChristmasRegistryClosed(now: Date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const get = (type: "year" | "month" | "day") =>
    Number(parts.find((p) => p.type === type)?.value);
  const year = get("year");
  if (year > 2026) return true;
  if (year < 2026) return false;
  return get("month") === 12 && get("day") >= 13;
}
