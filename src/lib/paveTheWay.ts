/**
 * Pave the Way, CCOF's first giving campaign (launched November 24, 2026,
 * open through December 31, 2026). The November 2026 newsletter's closing
 * card says the campaign "is open through December 31", which stops being
 * true at year's end, so the card swaps that sentence to past tense once
 * the campaign closes (PaveTheWayCard.tsx).
 *
 * True once the America/New_York calendar date is past December 31, 2026,
 * i.e. from midnight Eastern on January 1, 2027, which is exactly when the
 * Eastern year reaches 2027. Every later year also reads closed: the
 * newsletter page is a permanent record and the 2026 campaign never
 * reopens. Same timezone handling as isChristmasRegistryClosed
 * (christmasBanner.ts).
 */
export function isPaveTheWayClosed(now: Date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
  }).formatToParts(now);
  const year = Number(parts.find((p) => p.type === "year")?.value);
  return year >= 2027;
}
