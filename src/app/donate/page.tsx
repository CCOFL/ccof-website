import type { Metadata } from "next";
import Link from "next/link";
import { Container, Eyebrow } from "@/components/Section";
import { SectionHeading } from "@/components/PageHero";
import { LinkButton } from "@/components/Button";
import { DonationForm } from "@/components/DonationForm";
import { TrackedRegistryLink } from "@/components/TrackedRegistryLink";
import {
  ORG,
  FDACS_DISCLOSURE,
  TAX_NOTE,
  WALMART_REGISTRY,
  WALMART_SIGNIN_NOTE,
  WAYS_TO_GIVE,
} from "@/lib/site";
import { EVERY_GIFT_LINE, MOST_NEEDED, PAYPAL_MATCH } from "@/lib/giving";
import { isDecemberMatchWindow } from "@/lib/decemberMatch";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Make a tax-deductible one-time or monthly gift to The Children's Collective of Florida. Your donation funds practical support for kids in foster care, kinship homes, and crisis.",
  alternates: { canonical: "/donate" },
};

// searchParams is async in Next.js 16.
export default async function DonatePage({
  searchParams,
}: {
  searchParams: Promise<{ canceled?: string; previewMatchNote?: string }>;
}) {
  const { canceled, previewMatchNote } = await searchParams;
  // ?previewMatchNote=1 exists so the founder can review the December card on
  // a deploy preview before December; the copy is truthful whenever shown.
  const showMatchNote = isDecemberMatchWindow() || previewMatchNote === "1";

  return (
    <section className="bg-cream">
      <Container className="py-14 sm:py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          {/* Left: the ask */}
          <div>
            <Eyebrow>How to Help</Eyebrow>
            <h1
              className="font-extrabold tracking-tight text-sage-600"
              style={{ fontSize: "var(--text-display)", lineHeight: 1.05 }}
            >
              Change a childhood.
            </h1>
            <p className="measure mt-5 text-lg leading-relaxed text-muted">
              Every child deserves clothing that fits, the essentials to grow,
              toys that spark joy, and the dignity of not going without. Your
              gift helps our community build the local programs and the{" "}
              {ORG.storefrontProgram} that bring these to children across{" "}
              {ORG.storefrontCity}.
            </p>

            <div className="mt-8 rounded-2xl border border-sage/30 bg-sage/5 p-6 shadow-card">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-coral-deep">
                Local kids need clothing, gear, and more
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/90">
                Across Martin County, families are working to meet their
                children&apos;s basic needs. If you have quality strollers,
                clothing, books, or gear to give, that&apos;s the most direct way
                to help a child today. We come to you.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <LinkButton href="/give-goods">Give Goods</LinkButton>
                <LinkButton href="#give-funds" variant="secondary">
                  Give Funds
                </LinkButton>
              </div>
              <p className="mt-4 text-sm text-ink/90">
                {WALMART_REGISTRY.lead}{" "}
                <TrackedRegistryLink
                  href={WALMART_REGISTRY.href}
                  placement="donate-card"
                  className="font-semibold text-sage-600 underline-offset-4 hover:underline"
                >
                  {WALMART_REGISTRY.label} →
                </TrackedRegistryLink>
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {WALMART_SIGNIN_NOTE}
              </p>
            </div>

            {/* Trust signals */}
            <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl border border-line bg-cream p-4">
                <dt className="font-semibold text-ink">Tax-deductible</dt>
                <dd className="mt-1 text-muted">501(c)(3) · EIN {ORG.ein}</dd>
              </div>
              <div className="rounded-xl border border-line bg-cream p-4">
                <dt className="font-semibold text-ink">Secure</dt>
                <dd className="mt-1 text-muted">Processed by Stripe</dd>
              </div>
            </dl>

            <p className="mt-6 text-sm text-body">
              Want to see exactly where your support lands?{" "}
              <Link
                href="/where-it-goes"
                className="font-semibold text-sage-600 underline-offset-4 hover:underline"
              >
                Read our transparency promise →
              </Link>
            </p>
          </div>

          {/* Right: the working donation form */}
          <div>
            {/* Most-needed card above the gift form (founder brief 2026-11-01).
                Give Goods is its own page, so this ships on the Give Funds
                column only. */}
            <div className="mb-6 rounded-2xl border-l-4 border-sage bg-sage-tint p-6 shadow-card">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-sage-600">
                {MOST_NEEDED.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/90">
                {MOST_NEEDED.body} {MOST_NEEDED.cta.pre}
                <Link
                  href={MOST_NEEDED.cta.href}
                  className="font-semibold text-sage-600 underline-offset-4 hover:underline"
                >
                  {MOST_NEEDED.cta.linkText}
                </Link>
                {MOST_NEEDED.cta.post}
              </p>
            </div>

            <div
              id="give-funds"
              className="scroll-mt-24 rounded-3xl border border-line bg-cream p-6 shadow-card sm:p-8"
            >
              {canceled && (
                <p
                  className="mb-5 rounded-xl border border-line bg-cream px-4 py-3 text-sm text-ink"
                  role="status"
                >
                  No charge was made. Your checkout was canceled, and
                  you&apos;re welcome to try again whenever you&apos;re ready.
                </p>
              )}
              <h2 className="text-2xl font-bold text-sage">
                Make your gift
              </h2>
              {/* Standing founder line (2026-11-17): permanent, not campaign copy. */}
              <p className="mt-3 text-base font-semibold leading-snug text-ink">
                {EVERY_GIFT_LINE}
              </p>
              <p className="mt-2 text-sm text-muted">
                One-time or monthly. Choose an amount to begin.
              </p>
              <div className="mt-6">
                <DonationForm />
              </div>
              {/* Transparency link right beside the amount selector (brief task 5) */}
              <p className="mt-6 border-t border-line pt-5 text-center text-sm text-body">
                <Link
                  href="/where-it-goes"
                  className="font-semibold text-sage-600 underline-offset-4 hover:underline"
                >
                  See exactly where it goes →
                </Link>
              </p>
            </div>

            {/* December 2026 PayPal match note: self-gating (decemberMatch.ts
                keeps it to December 2026 Eastern), and deliberately OUTSIDE
                the Stripe card above, because gifts made on this page are not
                part of PayPal's match. */}
            {showMatchNote && (
              <div className="mt-6 rounded-2xl border border-sage/30 bg-sage/5 p-6 shadow-card">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-coral-deep">
                  {PAYPAL_MATCH.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/90">
                  {PAYPAL_MATCH.bodyBeforeTerms}
                  <a
                    href={PAYPAL_MATCH.termsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-sage-600 underline-offset-4 hover:underline"
                  >
                    {PAYPAL_MATCH.termsLinkText}
                  </a>
                  {PAYPAL_MATCH.bodyAfterTerms}
                </p>
                <p className="mt-4 text-sm">
                  <a
                    href={PAYPAL_MATCH.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-sage-600 underline-offset-4 hover:underline"
                  >
                    {PAYPAL_MATCH.ctaText} →
                  </a>
                </p>
              </div>
            )}

            {/* Required legal disclosures (brief §1) */}
            <div className="mt-6 space-y-3 text-xs leading-relaxed text-muted">
              <p>{TAX_NOTE}</p>
              <p>{FDACS_DISCLOSURE}</p>
            </div>
          </div>
        </div>

        {/* Ways to Give (founder brief 2026-12-27): full width below the
            two-column block, so the working donation form above is untouched.
            The brief's closing line is not rendered here because it is
            already on this page verbatim: EVERY_GIFT_LINE inside the Make
            your gift card (the brief's own "only if this sentence is not
            already on the page" condition). */}
        <div className="mt-16 sm:mt-20">
          <SectionHeading
            eyebrow={WAYS_TO_GIVE.eyebrow}
            title={WAYS_TO_GIVE.heading}
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-sage/30 bg-sage/5 p-6 shadow-card">
              <h3 className="text-lg font-bold text-sage-600">
                {WAYS_TO_GIVE.purchase.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/90">
                {WAYS_TO_GIVE.purchase.body}
              </p>
              <p className="mt-4 text-sm">
                <TrackedRegistryLink
                  href={WALMART_REGISTRY.href}
                  placement="ways-to-give"
                  className="font-semibold text-sage-600 underline-offset-4 hover:underline"
                >
                  {WAYS_TO_GIVE.purchase.linkText} →
                </TrackedRegistryLink>
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {WALMART_SIGNIN_NOTE}
              </p>
            </div>
            <div className="rounded-2xl border border-sage/30 bg-sage/5 p-6 shadow-card">
              <h3 className="text-lg font-bold text-sage-600">
                {WAYS_TO_GIVE.funds.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/90">
                {WAYS_TO_GIVE.funds.body}
              </p>
              <p className="mt-4 text-sm">
                <a
                  href={WAYS_TO_GIVE.funds.href}
                  className="font-semibold text-sage-600 underline-offset-4 hover:underline"
                >
                  {WAYS_TO_GIVE.funds.linkText}
                </a>
              </p>
            </div>
            <div className="rounded-2xl border border-sage/30 bg-sage/5 p-6 shadow-card">
              <h3 className="text-lg font-bold text-sage-600">
                {WAYS_TO_GIVE.goods.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/90">
                {WAYS_TO_GIVE.goods.body}
              </p>
              <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {WAYS_TO_GIVE.goods.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="font-semibold text-sage-600 underline-offset-4 hover:underline"
                  >
                    {l.label}
                  </Link>
                ))}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
