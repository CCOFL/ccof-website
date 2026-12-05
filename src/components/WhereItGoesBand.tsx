"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WHERE_IT_GOES_BAND } from "@/lib/site";

/**
 * Slim strip above the footer on every page except the homepage (which
 * carries the full-size WhereItGoesTeaser section instead) and
 * /where-it-goes itself (the band would point at itself). Rendered from
 * the root layout; founder direction 2026-12-05.
 *
 * Client component only for usePathname: the skip decision must follow
 * the route on client-side navigations, and at build time each page
 * prerenders with its own pathname, so static pages stay static.
 */
export function WhereItGoesBand() {
  const pathname = usePathname();
  if (pathname === "/" || pathname.startsWith("/where-it-goes")) {
    return null;
  }
  return (
    <aside aria-label="Where your support goes" className="border-t border-line bg-sage/10">
      <p className="mx-auto w-full max-w-6xl px-5 py-7 text-center text-sm leading-relaxed text-ink/90 sm:px-8">
        {WHERE_IT_GOES_BAND.line}{" "}
        <Link
          href={WHERE_IT_GOES_BAND.href}
          className="whitespace-nowrap font-semibold text-sage-600 underline-offset-4 hover:underline"
        >
          {WHERE_IT_GOES_BAND.linkText} →
        </Link>
      </p>
    </aside>
  );
}
