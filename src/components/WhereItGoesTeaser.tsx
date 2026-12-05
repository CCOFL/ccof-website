import Image from "next/image";
import Link from "next/link";
import { approvedPartners } from "@/lib/partners";
import { Reveal } from "./Reveal";

/**
 * Homepage teaser that surfaces the "Where It Goes" transparency page in the
 * page body, not just the footer (brief task 5).
 *
 * Founder direction 2026-12-05: the three pledge mini-cards that used to sit
 * here never drove clicks (GA4 Nov 7 to Dec 4: 304 homepage views became 9
 * /where-it-goes visits), so the column now shows the partners themselves:
 * the same written-consent roster the Where It Goes page renders, from the
 * one data file. Each card links the partner's own homepage in a new tab
 * (her requirement). Logos sit in a fixed box and scale to fit, never
 * stretched or recolored, and every card shares one size so no partner
 * stands out (same ethos as PartnersServed, founder 2026-11-20). The
 * pledges themselves still live in full on /where-it-goes.
 */
export function WhereItGoesTeaser() {
  const partners = approvedPartners();
  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-cream/85">
          Trust, in writing
        </p>
        <h2 className="text-3xl font-bold text-cream sm:text-4xl">
          Where everything you give goes
        </h2>
        <p className="measure mt-4 text-base leading-relaxed text-cream/80">
          We put our commitments in writing from day one, and what our
          community gives is already reaching the local nonprofit partners we
          serve.
        </p>
        <Link
          href="/where-it-goes"
          className="mt-6 inline-flex items-center gap-2 font-semibold text-cream underline-offset-4 hover:underline"
        >
          See exactly where it goes →
        </Link>
      </div>

      {partners.length > 0 && (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {partners.map((p, i) => {
            const inner = (
              <>
                {/* Fixed-height box whether or not a logo exists, so names
                    sit level across the row. */}
                <span className="relative block h-14 w-full">
                  {p.logo && (
                    <Image
                      src={p.logo.src}
                      alt={p.logo.alt}
                      unoptimized={p.logo.src.endsWith(".svg")}
                      fill
                      sizes="(min-width: 640px) 220px, 45vw"
                      className="object-contain"
                    />
                  )}
                </span>
                <span className="mt-3 block text-center text-xs font-semibold leading-snug text-ink">
                  {p.name}
                </span>
              </>
            );
            const cardClass =
              "flex h-full flex-col justify-center rounded-2xl bg-cream p-4 shadow-card";
            return (
              <Reveal as="li" key={p.name} delay={i * 90}>
                {p.url ? (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${cardClass} transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover`}
                  >
                    {inner}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <div className={cardClass}>{inner}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
      )}
    </div>
  );
}
