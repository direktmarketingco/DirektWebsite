"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Figure = {
  prefix: string;
  suffix: string;
  value: number;
  decimals: number;
  separator: string;
};

/** "184", "€1.42", "1,42 €": keep the prefix, suffix and the locale's decimal mark. */
function parseFigure(text: string): Figure | null {
  const match = text.match(/^(\D*?)(\d+)(?:([.,])(\d+))?(\D*)$/);
  if (!match) return null;
  const [, prefix, whole, separator = ".", fraction = "", suffix] = match;
  return {
    prefix,
    suffix,
    value: Number(fraction ? `${whole}.${fraction}` : whole),
    decimals: fraction.length,
    separator,
  };
}

function formatFigure(figure: Figure, value: number) {
  const number = value.toFixed(figure.decimals).replace(".", figure.separator);
  return `${figure.prefix}${number}${figure.suffix}`;
}

/**
 * Scroll behaviour for the sample report (GSAP only):
 * the sheet lies tilted and straightens as it scrolls into view, the page
 * underneath fans out, and the four figures roll up once.
 * Reduced motion and no JS: the sheet stays straight with its final numbers.
 */
export function ReportMotion({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      mm.add({ motion: MOTION_OK, wide: "(min-width: 768px)" }, (context) => {
        if (!context.conditions?.motion) return;
        const sheet = root.querySelector<HTMLElement>("[data-sheet]");
        const under = root.querySelector<HTMLElement>("[data-sheet-under]");
        const kpis = root.querySelector<HTMLElement>("[data-kpis]");
        // A gentler lean on phones, where the sheet fills the width.
        const tilt = context.conditions.wide ? -3 : -2;

        if (sheet) {
          // Rotation tracks scroll position one to one; the scrub lag does the easing,
          // so the lean stays visible while the sheet enters and is gone once it is read.
          const straighten = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root, start: "top bottom", end: "top 20%", scrub: 0.8 },
          });
          straighten.fromTo(sheet, { rotation: tilt, y: 48 }, { rotation: 0, y: 0 }, 0);
          if (under) {
            straighten.fromTo(
              under,
              { rotation: tilt * 0.6, x: 0, y: 24 },
              { rotation: 2.2, x: 12, y: 14 },
              0,
            );
          }
        }

        // Roll each figure up from zero, once. React's text node is updated in place.
        const counters = Array.from(root.querySelectorAll<HTMLElement>("[data-count]"));
        const restore: Array<() => void> = [];
        counters.forEach((element, index) => {
          const node = element.firstChild;
          if (!(node instanceof Text)) return;
          const original = node.data;
          const figure = parseFigure(original.trim());
          if (!figure) return;

          const state = { value: 0 };
          node.data = formatFigure(figure, 0);
          restore.push(() => {
            node.data = original;
          });
          gsap.to(state, {
            value: figure.value,
            duration: 1.6,
            delay: index * 0.09,
            ease: "expo.out",
            scrollTrigger: { trigger: kpis ?? root, start: "top 85%", once: true },
            onUpdate: () => {
              node.data = formatFigure(figure, state.value);
            },
          });
        });

        return () => restore.forEach((undo) => undo());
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
