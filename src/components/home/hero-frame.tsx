"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * The hero's orange frame. As the page moves on, it recedes: one scrubbed
 * value (--recede, 0 to 1) that hero.module.css turns into a slightly smaller
 * frame with softer corners and content that lags behind. The value is read
 * by CSS, so the tween stays correct across breakpoints and radius tokens.
 */
export function HeroFrame({
  children,
  className,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const frame = ref.current;
      if (!frame) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          frame,
          { "--recede": 0 },
          {
            "--recede": 1,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: 0,
              end: "bottom top",
              scrub: 0.5,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby={labelledBy} className={className}>
      {children}
    </section>
  );
}
