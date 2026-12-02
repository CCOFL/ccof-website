import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/Section";
import { ImpactPeriodTiles } from "@/components/ImpactPeriodTiles";
import { impactPeriods } from "@/lib/impact";
import type { NewsletterEdition } from "@/lib/newsletter";

/**
 * The structured monthly-letter article (general-only web edition format;
 * see lib/newsletter.ts for the governing posture). The issue page renders
 * the headline and opening in its PageHero; this component renders the rest.
 * The by-the-numbers tiles render from impactPeriods so the letter and
 * /impact can never disagree.
 */
export function NewsletterEditionArticle({
  edition,
}: {
  edition: NewsletterEdition;
}) {
  const period = impactPeriods.find((p) => p.slug === edition.slug);
  return (
    <Section background="white">
      <div className="grid gap-4 rounded-3xl border border-line bg-cream p-7 sm:p-8">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-coral-deep">
            Who we are
          </h2>
          <p className="measure mt-1 text-base leading-relaxed text-body">
            {edition.whoWeAre}
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-coral-deep">
            What we do
          </h2>
          <p className="measure mt-1 text-base leading-relaxed text-body">
            {edition.whatWeDo}
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-coral-deep">
            How we do it
          </h2>
          <p className="measure mt-1 text-base leading-relaxed text-body">
            {edition.howWeDoIt}
          </p>
        </div>
      </div>

      {edition.letterHeading && (
        <h2 className="mt-14 text-2xl font-bold text-sage-600">
          {edition.letterHeading}
        </h2>
      )}
      <div
        className={`measure ${edition.letterHeading ? "mt-4" : "mt-14"} space-y-4 text-base leading-relaxed text-body`}
      >
        {edition.letterParagraphs.map((para) => (
          <p key={para.slice(0, 40)}>{para}</p>
        ))}
        <p className="font-semibold text-ink">
          {edition.letterSignoffName}
          <span className="block text-sm font-normal text-muted">
            {edition.letterSignoffTitle}
          </span>
        </p>
      </div>

      {period && (
        <>
          <h2 className="mt-14 text-2xl font-bold text-sage-600">
            {period.heading}
          </h2>
          <div className="mt-6">
            <ImpactPeriodTiles tiles={period.tiles} cardBg="bg-cream" />
          </div>
          <p className="mt-4">
            <Link
              href="/impact"
              className="font-semibold text-sage-600 underline-offset-4 hover:underline"
            >
              See your impact →
            </Link>
          </p>
        </>
      )}

      <h2 className="mt-14 text-2xl font-bold text-sage-600">
        {edition.communityHeading}
      </h2>
      <p className="measure mt-4 text-base leading-relaxed text-body">
        {edition.communityParagraph}
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {edition.photos.map((photo) => (
          <figure key={photo.src}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line shadow-card">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-sm italic text-muted">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-14 rounded-3xl border border-sage/30 bg-cream p-7 sm:p-8">
        <h2 className="text-xl font-bold text-sage-600">
          {edition.plainlyHeading}
        </h2>
        <ul className="mt-4 space-y-3">
          {edition.plainlyBullets.map((bullet) => (
            <li
              key={bullet.slice(0, 40)}
              className="measure flex gap-3 text-base leading-relaxed text-body"
            >
              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral-deep" />
              {bullet}
            </li>
          ))}
        </ul>
      </div>

      <h2 className="mt-14 text-2xl font-bold text-sage-600">
        {edition.socialHeading}
      </h2>
      <p className="measure mt-4 text-base leading-relaxed text-body">
        {edition.socialParagraph}
      </p>

      <h2 className="mt-12 text-2xl font-bold text-sage-600">
        {edition.thankYouHeading}
      </h2>
      <p className="measure mt-4 text-base leading-relaxed text-body">
        {edition.thankYouParagraph}
      </p>

      <div className="mt-12 grid gap-10 sm:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold text-sage-600">
            {edition.nextHeading}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {edition.nextItems.map((item) => (
              <li
                key={item.slice(0, 40)}
                className="flex gap-3 text-base leading-relaxed text-body"
              >
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-bold text-sage-600">
            {edition.partHeading}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {edition.partItems.map((item) => (
              <li
                key={item.text.slice(0, 40)}
                className="flex gap-3 text-base leading-relaxed text-body"
              >
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral-deep" />
                <span>
                  {item.text}{" "}
                  {item.href && item.label && (
                    <Link
                      href={item.href}
                      className="font-semibold text-sage-600 underline-offset-4 hover:underline"
                    >
                      {item.label} →
                    </Link>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="measure mt-12 border-t border-line pt-6 text-sm italic leading-relaxed text-muted">
        {edition.scripture}
      </p>
    </Section>
  );
}
