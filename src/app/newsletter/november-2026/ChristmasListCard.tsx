"use client";

import { useEffect, useState } from "react";
import {
  CHRISTMAS_REGISTRY,
  isChristmasRegistryClosed,
} from "@/lib/christmasBanner";
import { trackRegistryClick } from "@/lib/analytics";
import { WALMART_SIGNIN_NOTE } from "@/lib/site";

/**
 * NOW WHAT card 1 on the November 2026 newsletter page. Open state is the
 * sent newsletter's copy verbatim; after the registry's last day (Saturday,
 * December 12, 2026, Eastern) the card swaps itself to the closed message
 * and drops the registry link, while the essentials card beside it stays
 * live. Closed-state copy is new for the web edition (flagged in the
 * 2026-12-02 PR for founder approval). The WALMART_SIGNIN_NOTE line under
 * the button is a web-edition addition too (founder-approved 2026-12-03),
 * recorded in the page's delta ledger; it renders only while the registry
 * is open, since the closed state has no link to explain.
 *
 * The page is static, so `initialShow`-style server answers can be stale:
 * same mechanism as ChristmasRegistryBanner, the client re-decides from the
 * visitor's clock so the swap happens at the exact midnight-Eastern
 * boundary regardless of cache age. ?previewRegistryClosed=1 forces the
 * closed state for deploy-preview review; read client-side on purpose, so
 * the page stays static.
 */
export function ChristmasListCard({
  initialClosed,
}: {
  initialClosed: boolean;
}) {
  const [closed, setClosed] = useState(initialClosed);

  // Deferred via setTimeout so the effect never calls setState synchronously.
  // Deliberately NOT requestAnimationFrame: rAF does not fire in background
  // or non-painting tabs, and this decision is load-bearing.
  useEffect(() => {
    const decide = () => {
      let preview = false;
      try {
        preview =
          new URLSearchParams(window.location.search).get(
            "previewRegistryClosed",
          ) === "1";
      } catch {
        // No search params available: fall through to the date alone.
      }
      setClosed(preview || isChristmasRegistryClosed());
    };
    const timer = setTimeout(decide, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="rounded-3xl border border-line bg-white p-7 shadow-card sm:p-8">
      <p className="text-xs font-bold uppercase tracking-wider text-coral-deep">
        {closed ? "1 · Closed December 12" : "1 · Closes Saturday, December 12"}
      </p>
      <h3 className="mt-2 text-2xl font-bold text-sage-600">
        Give a child their Christmas wish
      </h3>
      {closed ? (
        <p className="measure mt-3 text-base leading-relaxed text-body">
          This Christmas registry closed on December 12. Thank you to every
          neighbor who chose a gift for a local child. The essentials registry
          below stays open all year.
        </p>
      ) : (
        <>
          <p className="measure mt-3 text-base leading-relaxed text-body">
            Our partners sent us Christmas wish lists for 34 children: an age,
            a size and a wish, never a name. Every item on our Christmas
            registry comes from one of those lists. Choose a gift and it ships
            straight to us. Please order by December 12.
          </p>
          <p className="mt-5">
            <a
              href={CHRISTMAS_REGISTRY.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={CHRISTMAS_REGISTRY.ariaLabel}
              onClick={() => trackRegistryClick("christmas")}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-sage-600 px-5 py-2.5 text-[0.95rem] font-semibold text-cream shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-700 hover:shadow-card-hover focus-visible:outline-3 focus-visible:outline-offset-2 active:translate-y-0 active:scale-[0.98]"
            >
              Shop the Christmas list
            </a>
          </p>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            {WALMART_SIGNIN_NOTE}
          </p>
        </>
      )}
    </div>
  );
}
