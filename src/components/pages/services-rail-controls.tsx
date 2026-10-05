"use client";

import { useEffect, useState } from "react";
import { Arrow } from "@/components/ui/arrow";

type Props = {
  railId: string;
  prevLabel: string;
  nextLabel: string;
};

type Edges = { ready: boolean; start: boolean; end: boolean };

const buttonClass =
  "grid size-12 place-items-center rounded-full border border-line text-ink transition-[background-color,border-color,color,opacity] duration-300 ease-out-expo enabled:hover:border-ink enabled:hover:bg-ink enabled:hover:text-bg disabled:opacity-30 md:size-14";

/**
 * Previous / next buttons for a horizontal rail. The rail itself scrolls natively
 * (touch, trackpad, keyboard focus); these add a pointer-friendly way through it.
 * Edge state comes from an IntersectionObserver on the first and last item, so
 * nothing listens to scroll events. Hidden until it knows where the rail is.
 */
export function ServicesRailControls({ railId, prevLabel, nextLabel }: Props) {
  const [edges, setEdges] = useState<Edges>({ ready: false, start: true, end: false });

  useEffect(() => {
    const rail = document.getElementById(railId);
    const first = rail?.firstElementChild;
    const last = rail?.lastElementChild;
    if (!rail || !first || !last) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setEdges((previous) => {
          const next = { ...previous, ready: true };
          for (const entry of entries) {
            const visible = entry.intersectionRatio > 0.92;
            if (entry.target === first) next.start = visible;
            if (entry.target === last) next.end = visible;
          }
          return next.ready === previous.ready &&
            next.start === previous.start &&
            next.end === previous.end
            ? previous
            : next;
        });
      },
      { root: rail, threshold: [0, 0.92, 1] },
    );
    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, [railId]);

  function step(direction: 1 | -1) {
    const rail = document.getElementById(railId);
    const item = rail?.firstElementChild as HTMLElement | null | undefined;
    if (!rail || !item) return;
    const gap = Number.parseFloat(getComputedStyle(rail).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({ left: direction * (item.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  }

  // Nothing to step through when every item already fits.
  const hidden = !edges.ready || (edges.start && edges.end);

  return (
    <div className={`flex items-center gap-2 transition-opacity duration-300 ${hidden ? "invisible opacity-0" : ""}`}>
      <button
        type="button"
        aria-controls={railId}
        aria-label={prevLabel}
        disabled={edges.start}
        onClick={() => step(-1)}
        className={buttonClass}
      >
        <Arrow direction="left" className="size-4" />
      </button>
      <button
        type="button"
        aria-controls={railId}
        aria-label={nextLabel}
        disabled={edges.end}
        onClick={() => step(1)}
        className={buttonClass}
      >
        <Arrow direction="right" className="size-4" />
      </button>
    </div>
  );
}
