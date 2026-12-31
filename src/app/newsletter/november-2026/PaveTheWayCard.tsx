"use client";

import { useEffect, useState } from "react";
import { isPaveTheWayClosed } from "@/lib/paveTheWay";
import { LinkButton } from "@/components/Button";

/**
 * The newsletter's closing card ("It is not too late to give."). Open state
 * is the sent issue's copy verbatim; from midnight Eastern on January 1,
 * 2027 the first sentence swaps to past tense ("Pave the Way, our first
 * giving campaign, closed on December 31.", founder-approved 2026-12-30),
 * because this page is a permanent record and must not present a closed
 * campaign as open. The heading, the rest of the paragraph, and the donate
 * button are evergreen and render in both states.
 *
 * Same mechanism as ChristmasListCard on this page: the page is static, so
 * the server's answer can be stale; the client re-decides from the
 * visitor's clock so the swap lands at the exact midnight-Eastern boundary
 * regardless of cache age. ?previewPaveClosed=1 forces the closed state for
 * deploy-preview review; read client-side on purpose, so the page stays
 * static.
 */
export function PaveTheWayCard({ initialClosed }: { initialClosed: boolean }) {
  const [closed, setClosed] = useState(initialClosed);

  // Deferred via setTimeout so the effect never calls setState synchronously.
  // Deliberately NOT requestAnimationFrame: rAF does not fire in background
  // or non-painting tabs, and this decision is load-bearing.
  useEffect(() => {
    const decide = () => {
      let preview = false;
      try {
        preview =
          new URLSearchParams(window.location.search).get(
            "previewPaveClosed",
          ) === "1";
      } catch {
        // No search params available: fall through to the date alone.
      }
      setClosed(preview || isPaveTheWayClosed());
    };
    const timer = setTimeout(decide, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="mt-10 rounded-3xl border border-sage/30 bg-white p-7 shadow-card sm:p-8">
      <h3 className="text-xl font-bold text-sage-600">
        It is not too late to give.
      </h3>
      <p className="measure mt-3 text-base leading-relaxed text-body">
        {closed
          ? "Pave the Way, our first giving campaign, closed on December 31."
          : "Pave the Way is open through December 31."}{" "}
        We are a young organization, and every gift matters here in a way you
        can see. Twenty-five dollars covers the new essentials for one
        child’s bag. Every gift, at every size, extends the path from our
        community’s generosity to the kids who need it most.
      </p>
      <div className="mt-6">
        <LinkButton href="/donate">
          Give at ChildrensCollectiveFL.org/donate
        </LinkButton>
      </div>
    </div>
  );
}
