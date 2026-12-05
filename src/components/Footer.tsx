import Link from "next/link";
import Image from "next/image";
import {
  ORG,
  NAV,
  PRIMARY_CTA,
  SOCIAL,
  FDACS_DISCLOSURE,
  TAX_NOTE,
} from "@/lib/site";
import { LinkButton } from "./Button";

export function Footer() {
  const year = 2026;
  return (
    <footer className="bg-ink text-cream/85">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand + mission */}
          <div>
            <Image
              src="/brand/CCOF_Logo_v4_Reverse.svg"
              alt="The Children's Collective of Florida logo"
              width={160}
              height={160}
              className="h-auto w-40"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
              {ORG.tagline} Built in Martin County. Building for Florida.
            </p>
            <LinkButton href={PRIMARY_CTA.href} className="mt-5">
              {PRIMARY_CTA.label}
            </LinkButton>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cream/60">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-cream/80 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/newsletter"
                  className="text-cream/80 transition-colors hover:text-cream"
                >
                  Newsletter
                </Link>
              </li>
              <li>
                <Link
                  href="/give-goods"
                  className="text-cream/80 transition-colors hover:text-cream"
                >
                  Give Goods
                </Link>
              </li>
              <li>
                <Link
                  href="/pickup"
                  className="text-cream/80 transition-colors hover:text-cream"
                >
                  Schedule a Pickup
                </Link>
              </li>
              <li>
                <Link
                  href="/donate"
                  className="text-cream/80 transition-colors hover:text-cream"
                >
                  Give Funds
                </Link>
              </li>
              {/* Where It Goes is not repeated here: NAV carries it since
                  2026-12-05, and NAV.map above renders every NAV entry. */}
              <li>
                <Link
                  href="/partner-nonprofits"
                  className="text-cream/80 transition-colors hover:text-cream"
                >
                  For Partner Nonprofits
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact + social */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cream/60">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${ORG.email}`}
                  className="text-cream/80 transition-colors hover:text-cream"
                >
                  {ORG.email}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${ORG.adminEmail}`}
                  className="text-cream/80 transition-colors hover:text-cream"
                >
                  {ORG.adminEmail}
                </a>
              </li>
              <li>
                <a
                  href={ORG.phoneHref}
                  className="text-cream/80 transition-colors hover:text-cream"
                >
                  {ORG.phone}
                </a>
              </li>
              <li className="text-cream/70">
                {ORG.streetAddress}, {ORG.cityStateZip}
              </li>
              <li className="text-cream/70">
                {ORG.serviceArea}
              </li>
              {/* Live social channels only (entries in SOCIAL with an
                  href); href-less channels do not render. */}
              {SOCIAL.filter((s) => s.href).map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cream/80 transition-colors hover:text-cream"
                  >
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal links */}
        <nav
          aria-label="Legal"
          className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-cream/15 pt-8 text-sm"
        >
          {[
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Terms of Use", href: "/terms" },
            { label: "Donation & Refund Policy", href: "/donation-policy" },
            { label: "Sources & Methodology", href: "/sources" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-cream/75 transition-colors hover:text-cream"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Transparency / legal block (brief §5, §1). The Candid seal sits
            beside it as the one third-party credential in the cluster. */}
        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
          {/* Candid Seal of Transparency. Image is served dynamically by Candid
              and updates automatically when a new Seal is earned. However,
              Seals expire annually: the profile must be reviewed and refreshed
              each calendar year to keep the Seal current. Renewal reminder:
              January. Profile: https://app.candid.org/profile/16616338/edit */}
          <a
            href={ORG.candidProfile}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Candid Seal of Transparency: view our full Candid profile"
            className="shrink-0 self-start rounded-sm transition-opacity hover:opacity-85 focus-visible:outline-3 focus-visible:outline-offset-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- Candid's
                terms require their hosted image; next/image adds nothing for a
                third-party SVG. */}
            <img
              src="https://widgets.guidestar.org/prod/v1/pdp/transparency-seal/16616338/svg"
              alt=""
              width={108}
              height={108}
              className="h-auto w-[108px]"
            />
          </a>
          <div className="space-y-3 text-xs leading-relaxed text-cream/55">
            <p className="flex flex-wrap gap-x-4 gap-y-1">
              <span>501(c)(3) public charity</span>
              <span aria-hidden>·</span>
              <span>EIN {ORG.ein}</span>
              <span aria-hidden>·</span>
              <Link
                href="/registration"
                className="underline-offset-4 transition-colors hover:text-cream hover:underline"
              >
                FL Charitable Reg. #{ORG.flReg}
              </Link>
              <span aria-hidden>·</span>
              <span>FL Doc. No. {ORG.flDoc}</span>
            </p>
            <p>{TAX_NOTE}</p>
            <p className="max-w-3xl">{FDACS_DISCLOSURE}</p>
            <p className="pt-2 text-cream/60">
              © {year} {ORG.legalName}. All rights reserved.
              <span aria-hidden className="mx-2">
                ·
              </span>
              {/* Exact wording required by Netlify's Open Source plan. */}
              <a
                href="https://www.netlify.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 transition-colors hover:text-cream hover:underline"
              >
                This site is powered by Netlify
              </a>
              <span aria-hidden className="mx-2">
                ·
              </span>
              {/* Public source repo — satisfies the Netlify Open Source plan's
                  requirement that the site link to its open-source repository. */}
              <a
                href="https://github.com/CCOFL/ccof-website"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 transition-colors hover:text-cream hover:underline"
              >
                Open source on GitHub
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
