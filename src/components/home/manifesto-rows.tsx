"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import styles from "./manifesto.module.css";

/**
 * Scroll-scrubbed ledger rows. Per row, tied to its own scroll range: an
 * orange bar strikes through each line of the old way while it dims, the
 * brand arrow slides in along its own direction, and the real thing wipes in
 * from the left. Without motion the server markup is already the end state.
 */
export function ManifestoRows({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const list = ref.current;
      if (!list) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        list.dataset.animated = "";
        const splits: SplitText[] = [];
        // One live timeline per row; a re-split (resize, font load) replaces it.
        const live = new Map<HTMLElement, gsap.core.Timeline>();

        for (const row of list.querySelectorAll<HTMLElement>("[data-row]")) {
          const from = row.querySelector<HTMLElement>("[data-from]");
          const fromText = row.querySelector<HTMLElement>("[data-from-text]");
          const arrow = row.querySelector<HTMLElement>("[data-arrow]");
          const to = row.querySelector<HTMLElement>("[data-to]");
          if (!from || !fromText || !arrow || !to) continue;

          const split = SplitText.create(fromText, {
            type: "lines",
            tag: "span",
            linesClass: styles.strikeLine,
            aria: "none",
            autoSplit: true,
            onSplit(self) {
              const tl = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                  trigger: row,
                  start: "top 86%",
                  end: "top 36%",
                  scrub: 0.6,
                },
              });
              tl.fromTo(from, { "--dim": 1 }, { "--dim": 0.42, duration: 0.9 }, 0)
                .fromTo(
                  self.lines,
                  { "--strike": 0 },
                  { "--strike": 1, duration: 0.6, stagger: 0.22 },
                  0.05,
                )
                .fromTo(
                  arrow,
                  { xPercent: -90, yPercent: 90, autoAlpha: 0 },
                  { xPercent: 0, yPercent: 0, autoAlpha: 1, duration: 0.45, ease: "expo.out" },
                  0.5,
                )
                .fromTo(
                  to,
                  { clipPath: "inset(-0.25em 100% -0.25em -0.1em)" },
                  { clipPath: "inset(-0.25em 0% -0.25em -0.1em)", duration: 0.9, ease: "power3.out" },
                  0.62,
                );
              live.get(row)?.kill();
              live.set(row, tl);
              return tl;
            },
          });
          splits.push(split);
        }

        return () => {
          for (const tl of live.values()) tl.kill();
          for (const split of splits) split.revert();
          delete list.dataset.animated;
        };
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <ol ref={ref} className={className}>
      {children}
    </ol>
  );
}
