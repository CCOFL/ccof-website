import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Section, Eyebrow } from "@/components/Section";
import { PageHero, SectionHeading } from "@/components/PageHero";
import { ImpactPeriodTiles } from "@/components/ImpactPeriodTiles";
import { LinkButton } from "@/components/Button";
import { impactPeriods } from "@/lib/impact";
import { isChristmasRegistryClosed } from "@/lib/christmasBanner";
import { WALMART_REGISTRY, WALMART_SIGNIN_NOTE } from "@/lib/site";
import { ChristmasListCard } from "./ChristmasListCard";
import binAndDuffels from "../../../../public/images/newsletter/2026-11/bin-and-duffels.jpg";
import deliveryDayShoes from "../../../../public/images/newsletter/2026-11/delivery-day-shoes.jpg";
import heartOfTheHiveHandoff from "../../../../public/images/newsletter/2026-11/heart-of-the-hive-handoff.jpg";
import sortingSoiree1 from "../../../../public/images/newsletter/2026-11/sorting-soiree-1.jpg";
import sortingSoiree2 from "../../../../public/images/newsletter/2026-11/sorting-soiree-2.jpg";
import butterflyGarden from "../../../../public/images/newsletter/2026-11/butterfly-garden.jpg";

/*
 * The November 2026 community newsletter, published as sent (founder
 * month-end brief, 2026-12-02). Wording is verbatim from the emailed issue
 * except four web-edition deltas, each founder-approved 2026-12-02:
 * "launders it," removed from the Many-generous-hands sentence
 * (quality-warranty ruling 2026-08-24); "grants" -> "contributions" in the
 * thank-you paragraph (no public grant language, architecture 2026-09-04);
 * "the shelves" -> "the supply room" in the essentials card, the September
 * edition's treatment (shelves rule); and "sporting goods gift cards" ->
 * "Dick's Sporting Goods gift cards" in the new-shoes story (her brand-name
 * ruling for that one sentence; Dick's is named as the gift's brand only,
 * never as a sponsor, partner, donor, or supporter). A fifth delta,
 * founder-approved 2026-12-03: the WALMART_SIGNIN_NOTE small-print line
 * under both registry buttons, because Walmart sends signed-out visitors to
 * a sign-in page before showing any registry; the sent issue has no such
 * line. Photos are the issue's
 * own embedded images, founder-approved for the public version,
 * recompressed with EXIF/location metadata stripped. The bin photo shows
 * the bin's printed address as photographed (founder ruling 2026-12-03:
 * it is the public mailing address, also in the site footer); the caption
 * carries her "*Mailing address only." note so no reader takes it for a
 * drop-off location. Figures render from lib/impact.ts so this page, the
 * homepage, and /impact can never disagree.
 */

const launch = impactPeriods.find((p) => p.slug === "launch-to-2026-11");
const november = impactPeriods.find((p) => p.slug === "2026-11");
if (!launch || !november) {
  // Build-time guard: the page cannot render without its figures.
  throw new Error("november-2026 newsletter: impact periods missing");
}

// SEE IT tiles: values from the one impact data file, captions as sent.
const ninetyDayTiles = [
  { value: launch.tiles[0].value, unit: "pounds", caption: "of children’s goods weighed from community donations" },
  { value: launch.tiles[1].value, unit: "items", caption: "delivered to partner nonprofits" },
  { value: launch.tiles[2].value, unit: "children", caption: "received a package packed just for them" },
];
const novemberTiles = [
  { value: november.tiles[0].value, unit: "pounds", caption: "weighed from community donations" },
  { value: november.tiles[1].value, unit: "items", caption: "delivered to partner nonprofits" },
  { value: november.tiles[2].value, unit: "children", caption: "received an individual package" },
];

const DESCRIPTION = `Our first 90 days, by the numbers: ${launch.tiles[0].value} pounds of community donations weighed, ${launch.tiles[1].value} items delivered to partner nonprofits, and ${launch.tiles[2].value} children who received a package packed just for them.`;

export const metadata: Metadata = {
  title: "Community Newsletter, November 2026",
  description: DESCRIPTION,
  alternates: { canonical: "/newsletter/november-2026" },
  // No openGraph block on purpose (founder ruling 2026-12-03): defining one
  // suppresses the root app/opengraph-image.png file convention, leaving the
  // page with no share image at all. Omitting it entirely makes link
  // previews use the site's default brand card, exactly like the September
  // edition.
};

const hopeBullets = [
  {
    lead: "Volunteers came back.",
    rest: "A sorting event became a routine, and new faces keep joining.",
  },
  {
    lead: "A host said stay.",
    rest: "A local church that welcomed a bin for a short drive invited it to stay for good, and called us ministry partners.",
  },
  {
    lead: "Organizations are coming to us.",
    rest: "We sat down with three more organizations in November that want to work together.",
  },
  {
    lead: "Our community began to fund it.",
    rest: "Pave the Way, our first giving campaign, opened, and our first gifts arrived through our own website.",
  },
  {
    lead: "Every partner came back.",
    rest: "Each of our first partners has returned with another request. That is the measure we care about most.",
  },
];

const differentBullets = [
  {
    lead: "We work behind the scenes.",
    rest: "We strengthen the organizations already caring for children and families, lifting the burden of essentials so their people can do more.",
  },
  {
    lead: "One child at a time.",
    rest: "Every bag is packed by exact age and size, and delivered by the people who already know that child.",
  },
  {
    lead: "Every hour is volunteered.",
    rest: "Ninety days of sorting, packing and delivering, with no paid staff.",
  },
  {
    lead: "Private by design, accountable by record.",
    rest: "We never ask for a name or take a child’s photo, and every delivery is signed by both organizations.",
  },
];

export default function November2026NewsletterPage() {
  return (
    <>
      <PageHero
        eyebrow="Community Newsletter · November 2026 · Our first 90 days"
        title="September showed us this could work. October showed us it could grow. November, thanks to you, showed us it can last."
      />

      {/* WHY WE ARE HERE: the sent issue's section is its label plus prose,
          no sub-headline, so this renders the eyebrow alone. */}
      <Section background="white">
        <Eyebrow>Why we are here</Eyebrow>
        <div className="measure mt-2 space-y-4 text-base leading-relaxed text-body">
          <p>
            Tonight, somewhere near us, a child will arrive somewhere new with
            very little to call their own. A shelter. A foster home. A
            grandmother’s spare room. The love may already be there. What is
            missing is pajamas that fit, shoes in the right size, a toothbrush,
            and a bag that belongs to them.
          </p>
          <p>
            We exist so the people caring for that child never have to
            scramble for those things. You are the reason they don’t. This
            letter is here to show you what your generosity did.
          </p>
          <p className="text-lg font-bold text-sage-600">
            They call. We supply.
          </p>
        </div>
        <figure className="mt-10 max-w-2xl">
          <Image
            src={binAndDuffels}
            alt="Packed duffel bags beside a Collective Kids Closet donation bin"
            placeholder="blur"
            sizes="(max-width: 672px) 100vw, 672px"
            className="h-auto w-full rounded-2xl border border-line shadow-card"
          />
          <figcaption className="mt-2 text-sm italic text-muted">
            It starts with a bin in a lobby. It ends with a bag packed for one
            child. *Mailing address only.
          </figcaption>
        </figure>
      </Section>

      {/* A LETTER FROM STEPHANIE + the quote beneath it */}
      <Section background="cream">
        <h2 className="text-2xl font-bold text-sage-600 sm:text-3xl">
          A letter from Stephanie
        </h2>
        <div className="measure mt-6 space-y-4 text-base leading-relaxed text-body">
          <p>Dear friends,</p>
          <p>
            Ninety days ago we made our first delivery. I started this on
            faith, with a conviction that our community already had everything
            its children needed, and that someone simply had to connect the
            two. November answered that. Thirty-nine children have now
            received a package packed for them alone, and every piece of it
            came from you.
          </p>
          <p>
            I will be honest, because you have earned it. We are new, the need
            is growing faster than our funding, and our first giving campaign
            is still finding its footing. But I have watched God open one door
            after another, and I have watched this community walk through each
            one. My promise is simple: we will steward every gift with care,
            tell you the truth about what it did, and keep showing up.
          </p>
          <p>
            Thank you for believing before there was much to see. There is a
            great deal to see now.
          </p>
          <p className="font-semibold text-ink">
            Stephanie Haskins
            <span className="block text-sm font-normal text-muted">
              Founder &amp; President, The Children’s Collective of Florida
            </span>
          </p>
        </div>
        <figure className="measure mt-10 rounded-3xl border-l-4 border-sage bg-white p-6 shadow-card sm:p-7">
          <blockquote className="text-lg italic leading-relaxed text-ink/90">
            “The children really loved them, and we truly appreciated all the
            thought that went into putting them together. The impact these
            little acts of kindness have on them means more than you know.”
          </blockquote>
          <figcaption className="mt-3 text-sm font-semibold text-muted">
            A Team Leader at a children’s shelter, on the duffel bags your
            generosity filled
          </figcaption>
        </figure>
      </Section>

      {/* FEEL IT */}
      <Section background="white">
        <SectionHeading
          eyebrow="Feel it"
          title="What your generosity felt like in November"
          intro="No child is ever named or photographed. Every story is true, and every detail that could identify a family has been left out on purpose."
        />

        <h3 className="mt-12 text-xl font-bold text-sage-600">
          A closet for the hardest day
        </h3>
        <p className="measure mt-3 text-base leading-relaxed text-body">
          Children arrive at a children’s advocacy center in the middle of the
          hardest day of their lives. Too often they have left in borrowed
          clothes, because there was nothing else for them to wear. So in
          November your donations stocked their clothing closet: 65 pieces in
          youth and young adult sizes, new underwear and socks, two rolling
          racks and fifty hangers. Now a child can walk out of that building
          in clothes that fit and feel like their own, holding their head a
          little higher.
        </p>

        <h3 className="mt-10 text-xl font-bold text-sage-600">
          New shoes for every child in the house
        </h3>
        <p className="measure mt-3 text-base leading-relaxed text-body">
          Three children had just arrived at a children’s shelter, ages two,
          five and six. Each received a duffel bag of their own. Then a
          neighbor’s gift of Dick’s Sporting Goods gift cards did something
          wonderful. On the last day of the month, all nine children living in
          that home laced up brand-new athletic shoes, each pair in their own
          size.
        </p>
        <figure className="mt-6 max-w-md">
          <Image
            src={deliveryDayShoes}
            alt="Two women holding stacks of new shoe boxes and duffel bags"
            placeholder="blur"
            sizes="(max-width: 448px) 100vw, 448px"
            className="h-auto w-full rounded-2xl border border-line shadow-card"
          />
          <figcaption className="mt-2 text-sm italic text-muted">
            Delivery day: nine pairs of new shoes and three duffel bags.
          </figcaption>
        </figure>

        <h3 className="mt-10 text-xl font-bold text-sage-600">
          Asked at 10:42. Delivered by 3:20.
        </h3>
        <p className="measure mt-3 text-base leading-relaxed text-body">
          On a Friday morning, a partner serving families wrote to us at
          10:42. A baby needed diapers and wipes. They were delivered and
          signed for by 3:20 that afternoon, because a neighbor had already
          given them and they were waiting on our shelf.
        </p>

        <h3 className="mt-10 text-xl font-bold text-sage-600">
          Welcome, Heart of the Hive
        </h3>
        <p className="measure mt-3 text-base leading-relaxed text-body">
          No organization can reach every child alone. In November our board
          approved a new partner, Heart of the Hive Youth Enrichment Program,
          which walks alongside families in Martin County and along the
          Treasure Coast. Two days before Thanksgiving, eleven children across
          four families, from a seven-month-old baby to school-age kids, each
          received a duffel bag packed in their own sizes.
        </p>
        <figure className="mt-6 max-w-md">
          <Image
            src={heartOfTheHiveHandoff}
            alt="Heart of the Hive’s founder beside a car trunk filled with packed duffel bags"
            placeholder="blur"
            sizes="(max-width: 448px) 100vw, 448px"
            className="h-auto w-full rounded-2xl border border-line shadow-card"
          />
          <figcaption className="mt-2 text-sm italic text-muted">
            Handoff day with founder Meldonise Lane.
          </figcaption>
        </figure>
        <figure className="measure mt-8 rounded-3xl border-l-4 border-coral bg-cream p-6 sm:p-7">
          <blockquote className="text-lg italic leading-relaxed text-ink/90">
            “As my grandmother always said, there is no ’I’ in ’WE.’ Thank you
            for becoming part of our ’WE.’”
          </blockquote>
          <figcaption className="mt-3 text-sm font-semibold text-muted">
            Meldonise Lane, Founder and Executive Director, Heart of the Hive
          </figcaption>
        </figure>
      </Section>

      {/* SEE IT */}
      <Section background="cream">
        <SectionHeading
          eyebrow="See it"
          title="What it added up to"
          intro="Our first 90 days, September 1 through November 30, 2026"
        />
        <div className="mt-10">
          <ImpactPeriodTiles tiles={ninetyDayTiles} cardBg="bg-white" />
        </div>
        <h3 className="mt-12 text-xl font-bold text-sage-600">
          November alone
        </h3>
        <div className="mt-6">
          <ImpactPeriodTiles tiles={novemberTiles} cardBg="bg-white" />
        </div>
        <p className="measure mt-8 text-base leading-relaxed text-body">
          <strong>
            Seven children in September. Sixteen in October. Sixteen again in
            November.
          </strong>{" "}
          October was our breakout month, and November matched it. We do not
          take that for granted.
        </p>
        <p className="measure mt-5 text-xs leading-relaxed text-muted">
          Pounds are weighed community donations, not including individual
          donors or home pickups. Items include donated and purchased goods.
          Only children are counted, never the adults in a family. Our October
          letter reported 594.0 pounds; 14 pounds collected on November 2 from
          an October drive are now counted with that month. Every figure
          traces to a signed record.
        </p>

        <h3 className="mt-14 text-xl font-bold text-sage-600">
          Many generous hands
        </h3>
        <p className="measure mt-3 text-base leading-relaxed text-body">
          Before a child receives a bag, many hands have touched it. Someone
          places an item in a bin. A volunteer weighs it, checks every snap
          and zipper, and sorts it by size. In November our volunteers
          gathered for our first Sorting Soiree, and it is quickly becoming a
          routine. The goods came from the same kind of hands: a church thrift
          shop that sets aside bags every week, bin hosts who keep saying yes,
          and neighbors who gave 336 Pull-Ups and 66 diapers, every package
          sealed. If you hosted a bin or filled one, these numbers are yours.
        </p>
        <div className="mt-8 grid max-w-2xl gap-6 sm:grid-cols-2">
          <Image
            src={sortingSoiree1}
            alt="Volunteers sorting children’s clothing at a long table"
            placeholder="blur"
            sizes="(max-width: 640px) 100vw, 324px"
            className="h-auto w-full rounded-2xl border border-line shadow-card"
          />
          <Image
            src={sortingSoiree2}
            alt="A row of clear bins labeled by clothing size"
            placeholder="blur"
            sizes="(max-width: 640px) 100vw, 324px"
            className="h-auto w-full rounded-2xl border border-line shadow-card"
          />
        </div>
        <p className="measure mt-2 text-sm italic text-muted">
          Our Sorting Soiree. Every fold and every label gets the right item
          to the right child.
        </p>

        <p className="measure mt-10 text-base leading-relaxed text-body">
          And on a Saturday morning, our board, volunteers and their families
          planted a butterfly garden at a children’s shelter we serve. It has
          nothing to do with clothing, and everything to do with why we are
          here. Children who are healing deserve something beautiful to look
          at.
        </p>
        <figure className="mt-6 max-w-2xl">
          <Image
            src={butterflyGarden}
            alt="A volunteer in a Children’s Collective shirt planting in fresh mulch"
            placeholder="blur"
            sizes="(max-width: 672px) 100vw, 672px"
            className="h-auto w-full rounded-2xl border border-line shadow-card"
          />
          <figcaption className="mt-2 text-sm italic text-muted">
            Planting day. The garden is theirs now.
          </figcaption>
        </figure>
      </Section>

      {/* KNOW IT */}
      <Section background="white">
        <SectionHeading
          eyebrow="Know it"
          title="Why this works, and why we believe it can last"
          intro="One good month can be luck. Here is what gave us hope in November."
        />
        <ul className="mt-8 space-y-3.5">
          {hopeBullets.map((b) => (
            <li
              key={b.lead}
              className="measure flex gap-3 text-base leading-relaxed text-body"
            >
              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
              <span>
                <strong className="text-ink">{b.lead}</strong> {b.rest}
              </span>
            </li>
          ))}
        </ul>
        <h3 className="mt-12 text-xl font-bold text-sage-600">
          What makes us different
        </h3>
        <ul className="mt-5 space-y-3.5">
          {differentBullets.map((b) => (
            <li
              key={b.lead}
              className="measure flex gap-3 text-base leading-relaxed text-body"
            >
              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral-deep" />
              <span>
                <strong className="text-ink">{b.lead}</strong> {b.rest}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      {/* THANK YOU + the giving window */}
      <Section background="cream">
        <h2 className="text-2xl font-bold text-sage-600 sm:text-3xl">
          Thank you
        </h2>
        <p className="measure mt-5 text-base leading-relaxed text-body">
          To every donor who gave this season, at every size: thank you. Your
          gift bought the things that must be new, and it will make a real
          difference for the children who need it most. To our partners, who
          trust us with their lists. To our bin hosts and every neighbor who
          filled a bin. To the neighbors who sent holiday gifts and something
          soft to hold. To the local businesses whose contributions and gift
          cards became shoes and essentials. To our volunteers, and to a board
          that keeps showing up. You are the reason for every number in this
          letter.
        </p>
        <div className="mt-10 rounded-3xl border border-sage/30 bg-white p-7 shadow-card sm:p-8">
          <h3 className="text-xl font-bold text-sage-600">
            It is not too late to give.
          </h3>
          <p className="measure mt-3 text-base leading-relaxed text-body">
            Pave the Way is open through December 31. We are a young
            organization, and every gift matters here in a way you can see.
            Twenty-five dollars covers the new essentials for one child’s bag.
            Every gift, at every size, extends the path from our community’s
            generosity to the kids who need it most.
          </p>
          <div className="mt-6">
            <LinkButton href="/donate">
              Give at ChildrensCollectiveFL.org/donate
            </LinkButton>
          </div>
        </div>
      </Section>

      {/* NOW WHAT */}
      <Section background="white">
        <SectionHeading
          eyebrow="Now what"
          title="Three ways to be part of December"
        />
        <div className="mt-10 grid max-w-3xl gap-6">
          <ChristmasListCard initialClosed={isChristmasRegistryClosed()} />

          <div className="rounded-3xl border border-line bg-white p-7 shadow-card sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-coral-deep">
              2 · Always open, always current
            </p>
            <h3 className="mt-2 text-2xl font-bold text-sage-600">
              Stock the supply room with essentials
            </h3>
            <p className="measure mt-3 text-base leading-relaxed text-body">
              New underwear, socks, diapers, Pull-Ups and hygiene items go
              into nearly every bag, and they are the things we can never
              accept used. Our essentials registry always shows exactly what
              the supply room needs right now. Have gently used goods to give,
              especially teen sizes? Request a pickup at{" "}
              <Link
                href="/pickup"
                className="font-semibold text-sage-600 underline-offset-4 hover:underline"
              >
                ChildrensCollectiveFL.org/pickup
              </Link>
              .
            </p>
            <div className="mt-5">
              {/* Same registry URL the sent issue carries (it is the
                  site-wide WALMART_REGISTRY constant). */}
              <LinkButton href={WALMART_REGISTRY.href} variant="secondary">
                Shop the essentials list
              </LinkButton>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                {WALMART_SIGNIN_NOTE}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-white p-7 shadow-card sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-coral-deep">
              3 · New, because you asked
            </p>
            <h3 className="mt-2 text-2xl font-bold text-sage-600">
              Follow us on Instagram
            </h3>
            <p className="measure mt-3 text-base leading-relaxed text-body">
              In September we said we would earn trust before asking anyone to
              follow us. So many of you asked that we opened our page. Come
              see the work as it happens.
            </p>
            <div className="mt-5">
              <LinkButton
                href="https://www.instagram.com/childrenscollectivefl"
                variant="secondary"
              >
                Follow @childrenscollectivefl
              </LinkButton>
            </div>
          </div>
        </div>
      </Section>

      {/* Closing */}
      <Section background="cream">
        <p className="measure text-lg leading-relaxed text-body">
          We pray that every child on a caseworker’s list has something of
          their own to open this Christmas.
        </p>
        <p className="measure mt-8 border-t border-line pt-6 text-sm italic leading-relaxed text-muted">
          “And let us not be weary in well doing: for in due season we shall
          reap, if we faint not.”  Galatians 6:9 (KJV)
        </p>
        <p className="measure mt-8 text-base leading-relaxed text-body">
          <a
            href="/newsletters/CCOF_Community_Newsletter_2026-11.pdf"
            target="_blank"
            rel="noopener"
            className="font-semibold text-sage-600 underline underline-offset-4"
          >
            Download the PDF
          </a>
        </p>
      </Section>
    </>
  );
}
