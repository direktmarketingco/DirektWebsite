"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { images, type ImageKey } from "@/content/images";
import styles from "./hero.module.css";

/** Real photography behind the hero headline, one business after another. */
const SLIDES: ImageKey[] = [
  "hero",
  "serviceContent",
  "industryFood",
  "industryBeauty",
  "industryTourism",
  "serviceSocial",
];

/** Milliseconds each photo stays; the progress bar runs for exactly this long. */
const DURATION = 6000;

type CarouselState = {
  index: number;
  count: number;
  running: boolean;
  playing: boolean;
  reduce: boolean;
  go: (index: number) => void;
  next: () => void;
  toggle: () => void;
};

const CarouselContext = createContext<CarouselState | null>(null);

function useCarousel() {
  const value = useContext(CarouselContext);
  if (!value) throw new Error("HeroCarouselControls must sit inside HeroCarousel");
  return value;
}

/**
 * Wraps the hero content and paints a crossfading photo carousel behind it.
 * Photos change on their own every few seconds, pause while the hero is off
 * screen, and stay still for visitors who prefer reduced motion.
 */
export function HeroCarousel({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(true);
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.05,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const running = playing && inView && !reduce;
  const value: CarouselState = {
    index,
    count: SLIDES.length,
    running,
    playing,
    reduce,
    go: (target) => setIndex(((target % SLIDES.length) + SLIDES.length) % SLIDES.length),
    next: () => setIndex((current) => (current + 1) % SLIDES.length),
    toggle: () => setPlaying((current) => !current),
  };

  return (
    <CarouselContext.Provider value={value}>
      <div ref={ref} aria-hidden="true" className={styles.slides}>
        {SLIDES.map((key, slide) => {
          const image = images[key];
          const active = slide === index;
          return (
            <div
              key={key}
              data-active={active || undefined}
              data-running={running || undefined}
              className={styles.slide}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="100vw"
                loading={slide === 0 ? "eager" : "lazy"}
                fetchPriority={slide === 0 ? "high" : "auto"}
                className={styles.slideImg}
                style={image.position ? { objectPosition: image.position } : undefined}
              />
            </div>
          );
        })}
        <div className={styles.scrim} />
      </div>
      {children}
    </CarouselContext.Provider>
  );
}

/** Progress bars (one per photo, each a button) and a pause / play toggle. */
export function HeroCarouselControls({
  labels,
}: {
  labels: { pause: string; play: string; show: string };
}) {
  const { index, count, running, playing, reduce, go, next, toggle } = useCarousel();
  if (reduce) return null;

  return (
    <div className={styles.controls}>
      <div className={styles.bars}>
        {Array.from({ length: count }, (_, slide) => {
          const state = slide < index ? "done" : slide === index ? "active" : "todo";
          return (
            <button
              key={slide}
              type="button"
              onClick={() => go(slide)}
              aria-label={labels.show.replace("{n}", String(slide + 1))}
              aria-current={slide === index ? "true" : undefined}
              className={styles.bar}
            >
              <span
                // Remount the active fill so its animation restarts on every slide.
                key={slide === index ? `active-${index}` : `idle-${slide}`}
                data-state={state}
                data-running={running || undefined}
                className={styles.barFill}
                style={{ animationDuration: `${DURATION}ms` }}
                onAnimationEnd={slide === index ? next : undefined}
              />
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={toggle}
        className={styles.toggle}
      >
        <span aria-hidden="true" className={styles.toggleGlyph} data-playing={playing || undefined} />
        {playing ? labels.pause : labels.play}
      </button>
    </div>
  );
}
