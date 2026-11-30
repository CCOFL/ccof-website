import Image from "next/image";
import Link from "next/link";
import heroChildren from "../../public/images/hero-children.jpg";
import { Section, Eyebrow } from "@/components/Section";
import { LinkButton } from "@/components/Button";
import { FounderQuote } from "@/components/FounderQuote";
import { ImpactStats } from "@/components/ImpactStats";
import { GivingCycle } from "@/components/GivingCycle";
import { CollectMarquee } from "@/components/CollectMarquee";
import { WhereItGoesTeaser } from "@/components/WhereItGoesTeaser";
import { EmailCapture } from "@/components/EmailCapture";
import { SectionHeading } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ORG, MISSION_LEAD } from "@/lib/site";
import { getImpactStats, impactPeriods } from "@/lib/impact";
import { ImpactPeriodTiles } from "@/components/ImpactPeriodTiles";
import { ChristmasRegistryBanner } from "@/components/ChristmasRegistryBanner";
import { isChristmasBannerWindow } from "@/lib/christmasBanner";

// Re-fetch the impact figures from Supabase daily (data changes quarterly).
export const revalidate = 86400;

// The bin-receipt banner is gated on the bin program actually being live
// (zero placed bins as of 2026-08-21, so it would be a false claim today).
// Flip: set NEXT_PUBLIC_BIN_PROGRAM_LIVE=true in Netlify and redeploy. Do
// not delete the banner: the printed bin decal's left QR lands on this page.
const BIN_PROGRAM_LIVE = process.env.NEXT_PUBLIC_BIN_PROGRAM_LIVE === "true";

export default async function Home() {
  const impactStats = await getImpactStats();
  const latestImpact = impactPeriods[0];
  return (
    <>
      {/* Seasonal Christmas-registry bar, homepage only: renders itself
          November 30 through December 12, 2026 (Eastern) and removes itself after. initialShow
          is the server-side answer at revalidation time; the component
          re-decides client-side for exact boundaries and the preview param. */}
      <ChristmasRegistryBanner initialShow={isChristmasBannerWindow()} />

      {/* HERO — content starts in the first viewport; one primary + one secondary CTA (brief #4/#5) */}
      <section className="relative overflow-hidden bg-cream">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-28">
          {/* Bin-donor fast path: the printed bin QR codes land on this page,
              so the receipt route must be visible without scrolling once bins
              exist. Hidden until NEXT_PUBLIC_BIN_PROGRAM_LIVE is set. */}
          {BIN_PROGRAM_LIVE && (
            <Link
              href="/donated"
              className="mb-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-2xl border-2 border-coral bg-coral/5 px-5 py-3.5 transition-colors hover:bg-coral/10"
            >
              <span className="text-sm font-medium leading-snug text-ink sm:text-base">
                Recently donated goods? Tell us what you gave and we will send
                your receipt.
              </span>
              <span className="whitespace-nowrap text-sm font-bold text-coral-deep sm:text-base">
                Get my receipt →
              </span>
            </Link>
          )}
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Eyebrow>Built in Martin County. Building for Florida.</Eyebrow>
              <h1
                className="font-extrabold tracking-tight text-sage-600"
                style={{ fontSize: "var(--text-display)", lineHeight: 1.04 }}
              >
                Powered by Community.{" "}
                <span className="text-sage">Supporting Kids.</span>
              </h1>
              <p className="measure mt-6 text-lg leading-relaxed text-muted">
                {MISSION_LEAD}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <LinkButton href="/give-goods" size="lg">
                  Give Goods
                </LinkButton>
                <LinkButton href="/donate" variant="secondary" size="lg">
                  Give Funds
                </LinkButton>
              </div>
              <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <Link
                  href="/how-it-works"
                  className="font-semibold text-sage-600 underline-offset-4 hover:underline"
                >
                  Or see how it works →
                </Link>
                {/* Bin artwork promises pickups and its QR lands here, so the
                    offer must be visible in the first viewport. */}
                <Link
                  href="/pickup"
                  className="font-semibold text-sage-600 underline-offset-4 hover:underline"
                >
                  Too much to carry? We pick up →
                </Link>
              </p>
              {/* No Closet paragraph in the hero (founder ruling 2026-10-20):
                  the hero stays mission + ask. The giving cycle below carries
                  the storefront anchor and the donate-today expectation, so a
                  hero mention would introduce the storefront only to caveat
                  it, and would repeat the cycle's own steps. */}
            </div>

            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line shadow-card">
                <Image
                  src={heroChildren}
                  alt="Children playing together outdoors on the Treasure Coast"
                  fill
                  priority
                  placeholder="blur"
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="hero-fade object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* IMPACT — count-up stats (brief §6) */}
      <Section background="cream">
        <SectionHeading
          eyebrow="Why it matters"
          title="The need is local, and it is real"
          intro="Behind every number is a child in Martin County who needs the basics handled with care."
        />
        <div className="mt-12">
          <ImpactStats stats={impactStats} />
        </div>
      </Section>

      {/* THE GIVING CYCLE — closed self-sustaining loop (You give → We steward →
          Programs get funded → back to the community) */}
      <Section background="white">
        <SectionHeading
          eyebrow="The model"
          title="The giving cycle"
          intro="Our community's generosity fuels the Children's Collective Supply, and what you give cycles right back to local children through the organizations caring for them."
        />
        <div className="mt-12">
          <GivingCycle />
        </div>
      </Section>

      {/* MONTHLY IMPACT: "by the numbers" for the newest period. Renders
          from impactPeriods in lib/impact.ts: the monthly update is a
          one-file data edit, never a copy change here. */}
      <Section background="cream">
        <SectionHeading
          eyebrow="Our impact"
          title={latestImpact.heading}
          intro={latestImpact.intro}
        />
        <div className="mt-12">
          <ImpactPeriodTiles tiles={latestImpact.tiles} cardBg="bg-white" />
        </div>
        {/* Founder brief 2026-10-27: the method footnote renders under the
            stats here as well as on /impact (same data field). */}
        <p className="measure mt-6 text-xs leading-relaxed text-muted">
          {latestImpact.methodNote}
        </p>
        <p className="mt-8">
          <Link
            href="/impact"
            className="font-semibold text-sage-600 underline-offset-4 hover:underline"
          >
            See your impact →
          </Link>
        </p>
      </Section>

      {/* WHAT WE COLLECT — marquee (brief §6) */}
      <Section background="cream" className="overflow-hidden">
        <SectionHeading
          center
          eyebrow="Trusted Giving"
          title="What we collect"
          intro="Quality kids' goods, ready for a second home."
        />
        <div className="mt-10">
          <CollectMarquee />
        </div>
        <div className="mt-10 text-center">
          <LinkButton href="/give-goods">
            Give these goods
          </LinkButton>
        </div>
      </Section>

      {/* FOUNDING PARTNERS — invite the early community builders/supporters
          who help launch CCOF (businesses, congregations, schools, bin hosts).
          The "programs we fund" invitation lives on the Partner page. */}
      <Section background="white">
        <SectionHeading
          eyebrow="Founding Partners"
          title="Help us build the foundation"
          intro="Every lasting effort starts with people who believe early. Founding partners are the businesses, schools, congregations, and neighbors helping launch The Children's Collective, and there's room for you."
        />
        <div className="mt-10">
          <Reveal>
            {/* Warm invitation in place of empty logo boxes. */}
            <div className="group mx-auto max-w-2xl rounded-3xl border border-line bg-cream p-8 text-center shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-sage-light/60 hover:shadow-card-hover sm:p-10">
              <h3 className="text-2xl font-bold text-sage-600">
                Want to help?
              </h3>
              <p className="measure mx-auto mt-3 text-base leading-relaxed text-muted">
                This is powered by neighbors, businesses, schools, and
                congregations choosing to show up for local kids, collectively.
                Host a donation bin, run a goods drive, sponsor our first season,
                or simply spread the word. There&apos;s a place for you in the
                collective.
              </p>
              <div className="mt-6">
                <LinkButton href="/partner">
                  Become a founding partner
                  <span
                    aria-hidden
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </LinkButton>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* FOUNDER'S PROMISE — a personal guarantee at the decision point, just
          above the closing CTA (brief task 6: lead with why, reinforce with the
          founder's voice lower down). */}
      <Section background="cream">
        <FounderQuote />
      </Section>

      {/* WHERE IT GOES teaser — transparency/trust reassurance, placed low (just
          above the closing CTA) so it rewards an already-interested reader
          instead of burying the more critical goods, community, and founder
          content above it. */}
      <Section background="sage">
        <WhereItGoesTeaser />
      </Section>

      {/* FOLLOW OUR LAUNCH (brief §5) + closing donate CTA */}
      <Section background="charcoal">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              onDark
              eyebrow="Stay close"
              title="Follow our progress."
              intro="Our monthly letter shares what the community gave, where it went, and what comes next. You'll also be the first to know when the Collective Kids Closet opens its doors in Martin County in 2027."
            />
            <div className="mt-7">
              <EmailCapture onDark />
            </div>
            <p className="mt-4 text-sm text-cream/70">
              <Link
                href="/newsletter"
                className="font-semibold text-cream/90 underline-offset-4 hover:underline"
              >
                Read the latest letter &rarr;
              </Link>
            </p>
            <p className="mt-2 text-sm text-cream/70">
              Volunteer service is in development. Follow our progress to hear
              when it opens.
            </p>
          </div>
          <div className="rounded-3xl bg-sage/15 p-8 ring-1 ring-sage/25 lg:p-10">
            <p className="text-2xl font-bold leading-snug text-cream">
              Right now, the fastest way to help is to meet a local need.
              Donate the quality kids&apos; items your family has outgrown.
              Goods received are prioritized for our 501(c)(3) partner
              organizations, and the rest will fill the {ORG.storefrontProgram},
              opening in {ORG.storefrontCity} in {ORG.storefrontLaunch}.
            </p>
            <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <LinkButton href="/give-goods" size="lg" variant="inverse">
                Give Goods
              </LinkButton>
              <Link
                href="/donate"
                className="text-sm font-semibold text-cream/80 underline-offset-4 hover:text-cream hover:underline"
              >
                or give funds →
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
