import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { NewsletterEditionArticle } from "@/components/NewsletterEdition";
import { newsletterEditions } from "@/lib/newsletter";

export const metadata: Metadata = {
  title: "September 2026 Newsletter",
  description:
    "The September 2026 public edition of our monthly letter: our first month in action, what our community gave, and where it went.",
  alternates: { canonical: "/newsletter/september-2026" },
};

const edition = newsletterEditions.find((e) => e.slug === "2026-09");
if (!edition) {
  // Build-time guard: the page cannot render without its edition.
  throw new Error("newsletter: September 2026 edition missing from newsletterEditions");
}
const septemberEdition = edition;

export default function September2026NewsletterPage() {
  return (
    <>
      <PageHero
        eyebrow={`Community Newsletter · ${septemberEdition.label}`}
        title={septemberEdition.headline}
        intro={septemberEdition.opening}
      />
      <NewsletterEditionArticle edition={septemberEdition} />
    </>
  );
}
