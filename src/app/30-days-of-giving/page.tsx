import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { PageHero, SectionHeading } from "@/components/PageHero";
import { LinkButton } from "@/components/Button";
import { ImpactPeriodTiles } from "@/components/ImpactPeriodTiles";
import { impactPeriods } from "@/lib/impact";
import { THIRTY_DAYS } from "@/lib/site";

export const metadata: Metadata = {
  title: "30 Days of Giving",
  description:
    "Host one small indoor bin for 30, 60, or 90 days and invite your own community to give quality kids' goods.",
  // Linked + unindexed (founder, 2026-10-27): reachable from the
  // /host-a-bin callout and the one-pager's QR; kept out of nav, the
  // sitemap, and search results.
  robots: { index: false, follow: true },
};

/**
 * The 30 Days of Giving campaign page. Content is the public-facing screen
 * of the host one-pager v14 (see THIRTY_DAYS in lib/site.ts for what was
 * kept, rephrased, and omitted, and why). The stats band derives from
 * impactPeriods' launch-to-date period, so this page, the homepage, /impact,
 * and the printed one-pager can never disagree on a number.
 */
export default function ThirtyDaysOfGivingPage() {
  const launch =
    impactPeriods.find((p) => p.slug === "launch-to-2026-11") ??
    impactPeriods[0];
  // The one-pager's four-stat band, evolved at the November close: the TWO
  // MOST RECENT monthly figures (the launch period's categories are the
  // monthly pounds rows, one per month since launch), then the launch
  // total, then the items tile, so the band stays four tiles as months
  // accumulate. toFixed(1) keeps the weighed pounds exactly as stated
  // (608.0 displays as 608.0, not 608). "Month of ..." labels are the
  // founder's exact wording (addendum of 2026-11-01).
  const band = [
    ...launch.categories.slice(-2).map((m) => ({
      value: m.pounds.toFixed(1),
      unit: "pounds",
      caption: `Month of ${m.name}, weighed`,
    })),
    {
      // The total displays the founder's stated headline figure (the
      // launch tile), never a derived decimal: see the totalPounds note in
      // lib/impact.ts.
      value: launch.tiles[0].value,
      unit: launch.tiles[0].unit,
      caption: launch.tiles[0].caption,
    },
    // Items tile: index 1 since the partner-count tile was removed from the
    // launch band (founder ruling 2026-11-02).
    launch.tiles[1],
  ];

  return (
    <>
      <PageHero
        eyebrow={THIRTY_DAYS.eyebrow}
        title={THIRTY_DAYS.title}
        intro={THIRTY_DAYS.intro}
      />

      <Section background="white">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow={THIRTY_DAYS.eyebrow}
              title={THIRTY_DAYS.invitationHeading}
            />
            <p className="measure mt-6 text-base leading-relaxed text-body">
              {THIRTY_DAYS.invitation}
            </p>
          </div>
          <div className="rounded-3xl border border-line bg-cream p-7 shadow-card sm:p-8">
            <h3 className="text-xl font-bold text-sage-600">
              {THIRTY_DAYS.involvesHeading}
            </h3>
            <ul className="mt-4 space-y-3">
              {THIRTY_DAYS.involves.map((item) => (
                <li
                  key={item.slice(0, 40)}
                  className="flex gap-3 text-sm leading-relaxed text-body"
                >
                  <span
                    aria-hidden
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral-deep"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section background="cream">
        <SectionHeading
          eyebrow="By the numbers"
          title="Since our launch, by the numbers"
        />
        <div className="mt-10">
          <ImpactPeriodTiles tiles={band} cardBg="bg-white" />
        </div>
        <p className="measure mt-6 text-xs leading-relaxed text-muted">
          {launch.methodNote}
        </p>
      </Section>

      <Section background="white">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading center title={THIRTY_DAYS.ctaHeading} />
          <p className="measure mx-auto mt-4 text-base leading-relaxed text-body">
            {THIRTY_DAYS.ctaBody}
          </p>
          <div className="mt-7">
            <LinkButton href={THIRTY_DAYS.cta.href} size="lg">
              {THIRTY_DAYS.cta.label}
            </LinkButton>
          </div>
          <p className="measure mx-auto mt-10 border-t border-line pt-6 text-sm leading-relaxed text-muted">
            {THIRTY_DAYS.privacyLine}
          </p>
          <p className="measure mx-auto mt-3 text-sm leading-relaxed text-muted">
            {THIRTY_DAYS.acceptLine}
          </p>
        </div>
      </Section>
    </>
  );
}
