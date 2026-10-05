"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/components/motion/smooth-scroll";

type Props = { children: ReactNode; className?: string };

type Parts = {
  figure: HTMLElement;
  strips: HTMLElement[];
  marks: HTMLElement[];
  text: HTMLElement[];
};

/** Desktop tall enough to hold one statistic per screen. */
const SEQUENCE = "(min-width: 1024px) and (min-height: 620px)";
const MOTION = "(prefers-reduced-motion: no-preference)";

const rowFrom = (_: number, el: HTMLElement) => Number(el.dataset.from ?? 0);
const rowTo = (_: number, el: HTMLElement) => Number(el.dataset.to ?? 0);

/**
 * Client leaf for the market figures.
 * - Always: fits each figure to the width of its column (ResizeObserver, no scroll listeners).
 * - Desktop + motion: switches the track to sequence mode. The scroll position
 *   picks which statistic is shown; the change itself plays as a short timed
 *   transition (digits roll up like a counter), so scroll speed never changes.
 * - Smaller screens + motion: each stacked figure rolls up once on arrival.
 * - Reduced motion: nothing moves, the figures render at their final values.
 */
export function MarketSequence({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = ref.current;
      if (!track) return;
      const stats = gsap.utils.toArray<HTMLElement>("[data-stat]", track);
      let alive = true;

      // ---- Fit: font size so the figure spans its column exactly. ----
      const fit = () => {
        stats.forEach((stat) => {
          const figure = stat.querySelector<HTMLElement>("[data-figure]");
          if (!figure) return;
          const width = figure.getBoundingClientRect().width;
          const size = parseFloat(getComputedStyle(figure).fontSize);
          const target = stat.clientWidth;
          if (!width || !size || !target) return;
          figure.style.setProperty("--fit", `${((size * target) / width).toFixed(2)}px`);
        });
      };
      fit();
      let lastWidth = track.clientWidth;
      const observer = new ResizeObserver(() => {
        if (track.clientWidth === lastWidth) return;
        lastWidth = track.clientWidth;
        fit();
      });
      observer.observe(track);
      document.fonts?.ready.then(() => {
        if (alive) fit();
      });

      const mm = gsap.matchMedia();
      mm.add({ sequence: SEQUENCE, motion: MOTION }, (context, contextSafe) => {
        const { sequence, motion } = context.conditions ?? {};
        if (!motion || !contextSafe) return;

        // ---- Small screens: roll each figure once as it scrolls in. ----
        if (!sequence) {
          stats.forEach((stat) => {
            gsap.fromTo(
              gsap.utils.toArray<HTMLElement>("[data-strip]", stat),
              { "--row": rowFrom },
              {
                "--row": rowTo,
                duration: 1.8,
                ease: "expo.out",
                stagger: 0.07,
                scrollTrigger: { trigger: stat, start: "top 88%", once: true },
              },
            );
          });
          return;
        }

        // ---- Desktop: one statistic per screen. ----
        track.dataset.mode = "sequence";
        fit();

        const count = stats.length;
        const parts: Parts[] = stats.map((stat) => ({
          figure: stat.querySelector("[data-figure]") as HTMLElement,
          strips: gsap.utils.toArray<HTMLElement>("[data-strip]", stat),
          marks: gsap.utils.toArray<HTMLElement>("[data-mark]", stat),
          text: gsap.utils.toArray<HTMLElement>("[data-stat-label], [data-stat-source]", stat),
        }));
        const fills = gsap.utils.toArray<HTMLElement>("[data-progress-fill]", track);

        gsap.set(stats, { opacity: 0 });
        gsap.set(fills, { scaleX: 0, transformOrigin: "0% 50%" });

        let current = -1;
        let running: gsap.core.Timeline | null = null;

        const show = contextSafe((target: number) => {
          if (target === current) return;
          const previous = current;
          current = target;
          const direction = previous === -1 || target > previous ? 1 : -1;

          running?.kill();
          const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

          stats.forEach((stat, index) => {
            stat.toggleAttribute("data-active", index === target);
            if (index !== target && index !== previous) gsap.set(stat, { opacity: 0 });
          });

          if (previous >= 0) {
            const out = parts[previous];
            tl.to(out.figure, { yPercent: -14 * direction, opacity: 0, duration: 0.55 }, 0)
              .to(out.text, { y: -28 * direction, opacity: 0, duration: 0.45 }, 0)
              .set(stats[previous], { opacity: 0 });
          }

          if (target >= 0) {
            const next = parts[target];
            const at = previous >= 0 ? 0.16 : 0;
            tl.set(stats[target], { opacity: 1 }, at)
              .fromTo(
                next.figure,
                { yPercent: 16 * direction, opacity: 0 },
                { yPercent: 0, opacity: 1, duration: 1.1 },
                at,
              )
              .fromTo(
                next.strips,
                { "--row": rowFrom },
                { "--row": rowTo, duration: 1.7, stagger: 0.07 },
                at,
              )
              .fromTo(
                next.marks,
                { yPercent: 40, opacity: 0 },
                { yPercent: 0, opacity: 1, duration: 1, stagger: 0.05 },
                at + 0.2,
              )
              .fromTo(
                next.text,
                { y: 36 * direction, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.1, stagger: 0.1 },
                at + 0.12,
              );
          }
          running = tl;
        }) as (target: number) => void;

        // Filled right after creation; callbacks can fire while creating, hence the guard.
        const triggers: { range?: ScrollTrigger; entry?: ScrollTrigger } = {};
        const update = () => {
          const { range, entry } = triggers;
          if (!range || !entry) return;
          const index = Math.min(count - 1, Math.floor(range.progress * count));
          show(entry.progress > 0 ? index : -1);
        };

        // The sticky stage holds for the whole track: 220svh of scroll.
        triggers.range = ScrollTrigger.create({
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          onUpdate: update,
          onRefresh: update,
        });
        // The first figure starts rolling while the stage is still arriving.
        triggers.entry = ScrollTrigger.create({
          trigger: track,
          start: "top 72%",
          end: "bottom top",
          onUpdate: update,
          onRefresh: update,
        });
        update();

        gsap.to(fills, {
          scaleX: 1,
          ease: "none",
          duration: 1,
          stagger: 1,
          scrollTrigger: { trigger: track, start: "top top", end: "bottom bottom", scrub: true },
        });

        // Keyboard: focusing a hidden statistic's source scrolls to that statistic.
        const onFocus = (event: FocusEvent) => {
          const stat = (event.target as Element | null)?.closest<HTMLElement>("[data-stat]");
          const index = stat ? stats.indexOf(stat) : -1;
          const range = triggers.range;
          if (index < 0 || index === current || !range) return;
          const y = range.start + ((index + 0.5) / count) * (range.end - range.start);
          const lenis = getLenis();
          if (lenis) lenis.scrollTo(y, { immediate: true });
          else window.scrollTo(0, y);
        };
        track.addEventListener("focusin", onFocus);

        return () => {
          track.removeEventListener("focusin", onFocus);
          running?.kill();
          stats.forEach((stat) => stat.removeAttribute("data-active"));
          delete track.dataset.mode;
        };
      });

      return () => {
        alive = false;
        observer.disconnect();
        mm.revert();
      };
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
