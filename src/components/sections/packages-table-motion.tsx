"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const DESKTOP = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const COMPACT = "(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)";

/**
 * Builds the packages table in sequence when it scrolls into view: the
 * hairlines draw, the recommended column grows up from the baseline and gets
 * its orange rule, then each column's rows rise in order. Server-rendered
 * content is untouched without JavaScript or with reduced motion.
 */
export function PackagesTableMotion({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const columns = gsap.utils.toArray<HTMLElement>("[data-col]", root);
      const mm = gsap.matchMedia();

      mm.add(DESKTOP, () => {
        const tl = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: { trigger: root, start: "top 80%", once: true },
        });

        tl.from(
          root.querySelectorAll("[data-rule='h']"),
          { scaleX: 0, transformOrigin: "0% 50%", duration: 1.3 },
          0,
        ).from(
          root.querySelectorAll("[data-rule='v']"),
          { scaleY: 0, transformOrigin: "50% 0%", duration: 1.2, stagger: 0.12 },
          0.1,
        );

        columns.forEach((column, index) => {
          const at = 0.2 + index * 0.12;
          const fill = column.querySelector("[data-fill]");
          const accent = column.querySelector("[data-accent]");
          if (fill) tl.from(fill, { scaleY: 0, transformOrigin: "50% 100%", duration: 1.1 }, at);
          if (accent) {
            tl.from(accent, { scaleX: 0, transformOrigin: "0% 50%", duration: 0.9 }, at + 0.55);
          }
          tl.from(
            column.querySelectorAll("[data-row]"),
            { y: 28, opacity: 0, duration: 1, stagger: 0.07 },
            at + 0.1,
          );
        });
      });

      // Small screens: a simple reveal per package as it arrives.
      mm.add(COMPACT, () => {
        gsap.from(root.querySelectorAll("[data-rule='h']"), {
          scaleX: 0,
          transformOrigin: "0% 50%",
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: root, start: "top 88%", once: true },
        });

        columns.forEach((column) => {
          const tl = gsap.timeline({
            defaults: { ease: "expo.out" },
            scrollTrigger: { trigger: column, start: "top 85%", once: true },
          });
          const fill = column.querySelector("[data-fill]");
          const accent = column.querySelector("[data-accent]");
          if (fill) tl.from(fill, { scaleY: 0, transformOrigin: "50% 100%", duration: 1 }, 0);
          if (accent) tl.from(accent, { scaleX: 0, transformOrigin: "0% 50%", duration: 0.8 }, 0.45);
          tl.from(
            column.querySelectorAll("[data-row]"),
            { y: 20, opacity: 0, duration: 0.9, stagger: 0.06 },
            0.05,
          );
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
