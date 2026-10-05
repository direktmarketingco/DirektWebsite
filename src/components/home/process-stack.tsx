"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = { children: ReactNode; className?: string };

/** Must match the sticky media query in process.module.css, plus motion. */
const STACK =
  "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

/**
 * Depth for the sticky stack. While panel j travels up to its pinned spot:
 * - its photo settles from a slight zoom,
 * - the panel right under it scales to 0.94 and takes a shade,
 * - the panel two under it settles back once more (0.95 on its own wrapper).
 *
 * Positions are measured from the list (never from the sticky items, whose
 * boxes move while they are stuck), so a refresh mid-section stays correct.
 */
export function ProcessStack({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      mm.add(STACK, () => {
        const list = root.querySelector<HTMLElement>("ol");
        const items = gsap.utils.toArray<HTMLElement>("[data-process-item]", root);
        if (!list || items.length === 0) return;

        // Offset of item j inside the list as laid out in flow.
        const flowTop = (j: number) => {
          let y = 0;
          for (let k = 0; k < j; k += 1) {
            y += items[k].offsetHeight;
            y += parseFloat(getComputedStyle(items[k + 1]).marginTop) || 0;
          }
          return y;
        };
        const stickTop = (j: number) => parseFloat(getComputedStyle(items[j]).top) || 0;

        items.forEach((item, j) => {
          // From "item j enters at the bottom" to "item j reaches its pinned top".
          const arrival = () => ({
            trigger: list,
            start: () => `top+=${flowTop(j)} bottom`,
            end: () => `top+=${flowTop(j)} ${stickTop(j)}px`,
            scrub: true,
            invalidateOnRefresh: true,
          });

          const image = item.querySelector("img");
          if (image) {
            gsap.fromTo(image, { scale: 1.14 }, { scale: 1, ease: "none", scrollTrigger: arrival() });
          }

          const below = items[j - 1];
          if (below) {
            const panel = below.querySelector("[data-process-panel]");
            const shade = below.querySelector("[data-process-shade]");
            if (panel) {
              gsap.to(panel, { scale: 0.94, ease: "none", scrollTrigger: arrival() });
            }
            if (shade) {
              gsap.to(shade, { opacity: 0.28, ease: "none", scrollTrigger: arrival() });
            }
          }

          const deeper = items[j - 2]?.querySelector("[data-process-depth]");
          if (deeper) {
            gsap.to(deeper, { scale: 0.95, ease: "none", scrollTrigger: arrival() });
          }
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
