"use client";

import { useRef, useState } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Arrow } from "@/components/ui/arrow";
import styles from "./services-showcase.module.css";

type Item = { id: string; name: string };

type Props = {
  /** id of the section that holds the [data-service-panel] articles. */
  sectionId: string;
  label: string;
  items: Item[];
  className?: string;
};

const DESKTOP = "(min-width: 1024px)";

/**
 * Sticky index of the five services (desktop). The name whose panel crosses the
 * middle of the viewport is lit and carries the brand arrow; names already
 * passed send their arrow out up-right, names still ahead hold it below-left.
 * Also owns the photo reveals of the panels next to it.
 *
 * Without JavaScript every name stays at full strength; the dimmed states are
 * only applied once tracking runs.
 */
export function ServicesShowcaseIndex({ sectionId, label, items, className = "" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [tracking, setTracking] = useState(false);

  useGSAP(
    () => {
      const section = document.getElementById(sectionId);
      if (!section) return;
      const panels = gsap.utils.toArray<HTMLElement>("[data-service-panel]", section);
      const mm = gsap.matchMedia();

      // State, not decoration: runs for reduced motion too (CSS drops the transitions).
      mm.add(DESKTOP, () => {
        setTracking(true);
        panels.forEach((panel, index) => {
          ScrollTrigger.create({
            trigger: panel,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => {
              if (self.isActive) setActive(index);
            },
          });
        });
        return () => setTracking(false);
      });

      // Desktop: each photo opens from a narrower inset while the image settles.
      mm.add(`${DESKTOP} and ${MOTION_OK}`, () => {
        panels.forEach((panel) => {
          const frame = panel.querySelector<HTMLElement>("[data-panel-photo]");
          const image = frame?.querySelector("img");
          if (!frame) return;
          gsap.fromTo(
            frame,
            { clipPath: "inset(16% 9% 0% 9% round 18px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 18px)",
              ease: "none",
              scrollTrigger: { trigger: frame, start: "top bottom", end: "top 28%", scrub: true },
            },
          );
          if (image) {
            gsap.fromTo(
              image,
              { scale: 1.22 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          }
        });
      });

      // Small screens: a single, short reveal per photo. Nothing scrubbed.
      mm.add(`(max-width: 1023px) and ${MOTION_OK}`, () => {
        panels.forEach((panel) => {
          const frame = panel.querySelector<HTMLElement>("[data-panel-photo]");
          if (!frame) return;
          gsap.fromTo(
            frame,
            { clipPath: "inset(12% 0% 0% 0% round 14px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 14px)",
              duration: 1.2,
              ease: "expo.out",
              clearProps: "clipPath",
              scrollTrigger: { trigger: frame, start: "top 88%", once: true },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [sectionId], revertOnUpdate: true },
  );

  return (
    <nav
      ref={ref}
      aria-label={label}
      data-tracking={tracking || undefined}
      className={`${styles.index} ${className}`}
    >
      <ol className={styles.list}>
        {items.map((item, index) => {
          const state = index === active ? "active" : index < active ? "past" : "next";
          const words = item.name.split(" ");
          const last = words.pop();
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                data-state={state}
                aria-current={index === active && tracking ? "true" : undefined}
                className={styles.item}
              >
                {words.length > 0 ? `${words.join(" ")} ` : null}
                <span className="whitespace-nowrap">
                  {last}
                  <span aria-hidden="true" className={styles.arrow}>
                    <span className={styles.arrowGlyph}>
                      <Arrow className="block size-full" />
                    </span>
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
