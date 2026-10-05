"use client";

import { useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";

/** Sticky header that steps aside while reading down and returns on scroll up. */
export function HeaderShell({ children }: { children: ReactNode }) {
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [raised, setRaised] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    const nextRaised = y > 8;
    if (nextRaised !== raised) setRaised(nextRaised);
    if (reduce) return;
    const nextHidden = y > 240 && y > previous;
    if (nextHidden !== hidden) setHidden(nextHidden);
  });

  return (
    <motion.header
      data-raised={raised || undefined}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-40 border-b border-transparent bg-bg/85 backdrop-blur-md transition-colors duration-300 data-[raised]:border-line"
    >
      {children}
    </motion.header>
  );
}
