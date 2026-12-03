import type { Metadata } from "next";
import Link from "next/link";
import { Section, Eyebrow } from "@/components/Section";
import { PageHero } from "@/components/PageHero";
import { newsletterIssues } from "@/lib/newsletter";

export const metadata: Metadata = {
  title: "Newsletter",
  description:
    "The monthly letter from The Children's Collective of Florida: what our community gave, where it went, and what comes next. Serving Martin County, extending our reach to neighboring communities.",
  alternates: { canonical: "/newsletter" },
};

/**
 * Newsletter index: every published web edition, newest first, one card per
 * issue. Issue pages live under app/newsletter/; adding an issue is one
 * entry in newsletterIssues (lib/newsletter.ts) plus its page.
 */
export default function NewsletterIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Powered by Community"
        title="Our monthly letter"
        intro="Each month we write to our board, partners, hosts, and neighbors: the honest record of what our community gave, where it went, and what comes next. These are the public editions."
      />
      <Section background="white">
        <div className="grid gap-6">
          {newsletterIssues.map((issue) => (
            <article
              key={issue.href}
              className="rounded-3xl border border-line bg-cream p-7 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-sage-light/60 hover:shadow-card-hover sm:p-8"
            >
              <Eyebrow>{issue.label}</Eyebrow>
              <h2 className="max-w-3xl text-2xl font-bold leading-snug text-sage-600">
                <Link
                  href={issue.href}
                  className="underline-offset-4 hover:underline"
                >
                  {issue.title}
                </Link>
              </h2>
              <p className="measure mt-3 text-base leading-relaxed text-body">
                {issue.description}
              </p>
              <p className="mt-4">
                <Link
                  href={issue.href}
                  className="font-semibold text-sage-600 underline-offset-4 hover:underline"
                >
                  Read the letter →
                </Link>
              </p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
