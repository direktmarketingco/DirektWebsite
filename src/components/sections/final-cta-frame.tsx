"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const DESKTOP = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/**
 * The orange closing frame. On desktop it opens to its full width as it
 * arrives (a clip-path scrubbed by scroll), mirroring the hero receding at the
 * top of the page. Content is server-rendered; this only adds the motion.
 */
export function FinalCtaFrame({
  className,
  labelledBy,
  children,
}: {
  className?: string;
  labelledBy: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const frame = ref.current;
      if (!frame) return;
      const mm = gsap.matchMedia();

      mm.add(DESKTOP, () => {
        const radius = parseFloat(getComputedStyle(frame).borderTopLeftRadius) || 32;
        // The side inset never exceeds the page gutter (32px from 1024px up),
        // so no content is ever clipped.
        gsap.fromTo(
          frame,
          { clipPath: `inset(0px 32px 0px 32px round ${Math.round(radius * 2.5)}px)` },
          {
            clipPath: `inset(0px 0px 0px 0px round ${radius}px)`,
            ease: "none",
            scrollTrigger: { trigger: frame, start: "top bottom", end: "top 35%", scrub: true },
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
