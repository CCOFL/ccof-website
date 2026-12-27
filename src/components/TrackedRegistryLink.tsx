"use client";

import type { ReactNode } from "react";
import { trackRegistryClick, type RegistryPlacement } from "@/lib/analytics";

/**
 * Shared anchor for Everyday Essentials registry links: one place for the
 * new-tab attributes and the GA4 registry_click event, so every placement is
 * counted and the number means "all registry clicks" (founder scope decision
 * 2026-12-27). Renders the same markup as the plain <a> links it replaced;
 * styling stays with the caller via className.
 */
export function TrackedRegistryLink({
  href,
  placement,
  className,
  ariaLabel,
  children,
}: {
  href: string;
  placement: RegistryPlacement;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => trackRegistryClick("everyday", placement)}
      className={className}
    >
      {children}
    </a>
  );
}
