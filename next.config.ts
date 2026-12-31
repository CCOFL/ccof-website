import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // 301s for legacy Wix URLs that may have been shared (brief priority #3).
    return [
      {
        source: "/copy-of-donate",
        destination: "/donate",
        permanent: true,
      },
      {
        source: "/donation-thank-you-page",
        destination: "/donate/thank-you",
        permanent: true,
      },
      {
        // No events are being carried over — retire these orphan pages.
        source: "/event-details/:slug*",
        destination: "/",
        permanent: true,
      },
      {
        // The bin-host search ad SHOWS this path to searchers: its display
        // URL is childrenscollectivefl.org/host-a-bin/martin-county, where
        // "martin-county" is a cosmetic display path (the ad's real final
        // URL is /host-a-bin, campaign record 2026-10-28). Display paths
        // are cosmetic to Google but real to people: anyone who typed the
        // advertised address hit a 404 until this redirect. Exact match on
        // purpose: if a real Martin County page is ever built, delete this
        // redirect in the same PR.
        source: "/host-a-bin/martin-county",
        destination: "/host-a-bin",
        permanent: true,
      },
      {
        // Stable QR address for the NEED NOW list (founder, 2026-10-27):
        // printed codes point here and never go stale if the section moves.
        source: "/needs",
        destination: "/give-goods#need-now",
        permanent: false,
      },
      {
        // Stable address for the partner Goods Request Google Form (founder
        // brief 2026-10-21). 307 on purpose: the destination changes if the
        // form is ever replaced. Canonical /d/e/ respondent URL rather than
        // the editor-derived /d/<id>/viewform, skipping Google's extra hop.
        source: "/request",
        destination:
          "https://docs.google.com/forms/d/e/1FAIpQLSc_x4MjtUECrMW3T3hYxQyzHpFYXwxBzmEJDQT3l3rdPoNcSA/viewform",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
