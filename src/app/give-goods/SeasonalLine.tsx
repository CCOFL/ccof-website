"use client";

import { useEffect, useState } from "react";
import { isPostHolidayWindow } from "@/lib/postHolidayWindow";

/**
 * One-line seasonal greeting in the /give-goods hero, shown only during the
 * post-holiday window (December 26 through January 31, Eastern), recurring
 * every year. Copy approved by the founder 2026-12-31, the same night the
 * search campaign was pointed at post-holiday donation searches: clicks from
 * those searches land on this page, and this line meets them. "Gently loved"
 * is the founder's phrase.
 *
 * Same mechanism as ChristmasListCard and PaveTheWayCard: the page is
 * static, so the server's answer can be stale; the client re-decides from
 * the visitor's clock, and the line appears and retires itself at the window
 * boundaries regardless of cache age. For deploy-preview review in either
 * state, ?previewSeasonal=off forces it hidden and ?previewSeasonal=on
 * forces it shown; read client-side on purpose, so the page stays static.
 */
export function SeasonalLine({ initialShown }: { initialShown: boolean }) {
  const [shown, setShown] = useState(initialShown);

  // Deferred via setTimeout so the effect never calls setState synchronously.
  // Deliberately NOT requestAnimationFrame: rAF does not fire in background
  // or non-painting tabs, and this decision is load-bearing.
  useEffect(() => {
    const decide = () => {
      let preview: string | null = null;
      try {
        preview = new URLSearchParams(window.location.search).get(
          "previewSeasonal",
        );
      } catch {
        // No search params available: fall through to the date alone.
      }
      if (preview === "on") setShown(true);
      else if (preview === "off") setShown(false);
      else setShown(isPostHolidayWindow());
    };
    const timer = setTimeout(decide, 0);
    return () => clearTimeout(timer);
  }, []);

  if (!shown) return null;

  return (
    <p className="mb-5 inline-block rounded-2xl border border-coral/40 bg-coral/10 px-4 py-2.5 text-sm font-semibold text-coral-deep">
      Clearing out after the holidays? Outgrown and gently loved children’s
      goods are welcome here, clothing included.
    </p>
  );
}
