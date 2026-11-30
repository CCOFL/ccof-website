"use client";

import { useEffect, useState } from "react";
import {
  CHRISTMAS_REGISTRY,
  isChristmasBannerWindow,
} from "@/lib/christmasBanner";
import { trackRegistryClick } from "@/lib/analytics";

/**
 * Slim seasonal bar above the homepage hero, linking the Christmas registry.
 * Shows itself December 1-12, 2026 (Eastern) and removes itself after.
 *
 * The homepage is static with daily revalidation, so `initialShow` (computed
 * server-side at render time) keeps the steady-state HTML stable, and the
 * client effect re-decides from the visitor's clock so the banner flips at
 * the exact midnight-Eastern boundaries regardless of cache age.
 * ?previewChristmasBanner=1 forces it on for deploy-preview review before
 * December; read client-side on purpose, so the page stays static.
 */
export function ChristmasRegistryBanner({
  initialShow,
}: {
  initialShow: boolean;
}) {
  const [show, setShow] = useState(initialShow);

  // Deferred via requestAnimationFrame (same idiom as Header.tsx) so the
  // effect never calls setState synchronously.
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
    const raf = requestAnimationFrame(decide);
    return () => cancelAnimationFrame(raf);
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
