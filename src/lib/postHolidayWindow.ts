/**
 * The post-holiday giving window: December 26 through January 31, Eastern
 * time, recurring every year. /give-goods shows a one-line seasonal greeting
 * during it (founder-approved 2026-12-31, the same night the search campaign
 * was pointed at post-holiday donation searches; clicks from those searches
 * land on /give-goods and this line meets them). Recurs annually by design:
 * the January clear-out happens every year and the line's copy is evergreen
 * inside the window. Same timezone handling as isChristmasRegistryClosed and
 * isPaveTheWayClosed.
 */
export function isPostHolidayWindow(now: Date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const month = Number(parts.find((p) => p.type === "month")?.value);
  const day = Number(parts.find((p) => p.type === "day")?.value);
  return month === 1 || (month === 12 && day >= 26);
}
