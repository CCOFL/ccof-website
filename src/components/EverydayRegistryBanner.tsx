"use client";

import { usePathname } from "next/navigation";
import { EVERYDAY_REGISTRY_BANNER, WALMART_REGISTRY } from "@/lib/site";
import { TrackedRegistryLink } from "@/components/TrackedRegistryLink";

/**
 * Slim standing bar under the header on every public page, linking the
 * Everyday Essentials Walmart registry (WALMART_REGISTRY.href is the single
 * source of the URL). Took over the seasonal Christmas bar's slot in the root
 * layout (founder brief 2026-12-27): always on, no date window, and
 * deliberately free of the Walmart sign-in note (founder ruling 2026-12-03).
 *
 * Client component for usePathname and the click event: /admin is a working
 * surface, not a public page, so the banner skips it. Each page prerenders
 * with its own pathname, so static pages stay static.
 *
 * bg-sage-700 is load-bearing: the bar's small cream text needs WCAG AA
 * 4.5:1, and against cream the flagship sage (#748865) measures 3.66:1 while
 * sage-700 (#536249) measures 6.21:1.
 */
export function EverydayRegistryBanner() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <TrackedRegistryLink
      href={WALMART_REGISTRY.href}
      placement="banner"
      ariaLabel={EVERYDAY_REGISTRY_BANNER.ariaLabel}
      className="group block bg-sage-700 px-5 py-2.5 text-center text-sm leading-snug text-cream focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-cream sm:px-8"
    >
      {EVERYDAY_REGISTRY_BANNER.message}{" "}
      <span className="whitespace-nowrap font-bold underline-offset-4 group-hover:underline">
        {EVERYDAY_REGISTRY_BANNER.linkText} →
      </span>
    </TrackedRegistryLink>
  );
}
