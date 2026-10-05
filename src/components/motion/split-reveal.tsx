"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  /** Delay in seconds after the element enters the viewport. */
  delay?: number;
  /** ScrollTrigger start position. */
  start?: string;
};

/**
 * Headline reveal: each line rises out of its own mask when it scrolls into view.
 * Server-rendered text stays readable without JavaScript and for reduced motion.
 * Use for section headlines below the fold (the hero has its own CSS entrance).
 */
export function SplitReveal({
  as: Tag = "div",
  children,
  className,
  id,
  delay = 0,
  start = "top 85%",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create(element, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.2,
              stagger: 0.09,
              delay,
              ease: "expo.out",
              scrollTrigger: { trigger: element, start, once: true },
            });
          },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
