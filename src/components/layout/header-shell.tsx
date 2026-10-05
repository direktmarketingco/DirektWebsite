"use client";

import { useState, type ReactNode } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

/**
 * Sticky header. It stays in place (the audit button must always be reachable)
 * and gains a hairline once the page scrolls.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const { scrollY } = useScroll();
  const [raised, setRaised] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const next = y > 8;
    if (next !== raised) setRaised(next);
  });

  return (
    <header
      data-raised={raised || undefined}
      className="sticky top-0 z-40 border-b border-transparent bg-bg/90 backdrop-blur-md transition-colors duration-300 data-[raised]:border-line"
    >
      {children}
    </header>
  );
}
