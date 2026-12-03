"use client";

import { useEffect, useState } from "react";
import {
  CHRISTMAS_REGISTRY,
  isChristmasBannerWindow,
} from "@/lib/christmasBanner";
import { trackRegistryClick } from "@/lib/analytics";

/**
 * Slim seasonal bar under the header on every page (rendered from the root
 * layout; founder direction 2026-12-03), linking the Christmas registry.
 * Shows itself November 30 through December 12, 2026 (Eastern) and removes
 * itself after.
 *
 * Pages are static (the homepage revalidates daily), so `initialShow`
 * (computed server-side at render time) keeps the steady-state HTML stable,
 * and the client effect re-decides from the visitor's clock so the banner
 * flips at the exact midnight-Eastern boundaries regardless of cache age.
 * ?previewChristmasBanner=1 forces it on for deploy-preview review before
 * December; read client-side on purpose, so the pages stay static.
 */
export function ChristmasRegistryBanner({
  initialShow,
}: {
  initialShow: boolean;
}) {
  const [show, setShow] = useState(initialShow);

  // Deferred via setTimeout so the effect never calls setState synchronously.
  // Deliberately NOT requestAnimationFrame: rAF does not fire in background
  // or non-painting tabs, and this decision is load-bearing (a visitor who
  // opens the page in a background tab must still get the banner).
  useEffect(() => {
    const decide = () => {
      let preview = false;
      try {
        preview =
          new URLSearchParams(window.location.search).get(
            "previewChristmasBanner",
          ) === "1";
      } catch {
        // No search params available: fall through to the date window alone.
      }
      setShow(preview || isChristmasBannerWindow());
    };
    const timer = setTimeout(decide, 0);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <a
      href={CHRISTMAS_REGISTRY.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={CHRISTMAS_REGISTRY.ariaLabel}
      onClick={() => trackRegistryClick("christmas")}
      className="group block bg-coral-deep px-5 py-2.5 text-center text-sm leading-snug text-cream focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-cream sm:px-8"
    >
      {CHRISTMAS_REGISTRY.message}{" "}
      <span className="whitespace-nowrap font-bold underline-offset-4 group-hover:underline">
        {CHRISTMAS_REGISTRY.linkText} →
      </span>
    </a>
  );
}
