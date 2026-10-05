"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { springValue, type MotionValue } from "motion/react";

/** Desktop with a real mouse, and only when motion is welcome. */
const QUERY =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/** Mona Sans axes. Rest matches hero.module.css; the pointer pulls words between far and near. */
const REST = { wght: 800, wdth: 118 };
const FAR = { wght: 770, wdth: 115 };
const NEAR = { wght: 900, wdth: 125 };
/** How far the pull reaches, in em of the headline. */
const REACH = 1.5;
/** Critically damped: soft, a little late, never bouncy. */
const WORD_SPRING = { stiffness: 140, damping: 23, mass: 1, restDelta: 0.02, restSpeed: 0.05 };
const CHIP_SPRING = { stiffness: 90, damping: 20, mass: 1, restDelta: 0.01, restSpeed: 0.05 };
/** Largest drift of the photo inside its chip, in px. */
const CHIP_DRIFT = 9;

type Box = { left: number; top: number; right: number; bottom: number };
type BreathingWord = {
  el: HTMLElement;
  wght: MotionValue<number>;
  wdth: MotionValue<number>;
  box: Box;
  stop: () => void;
};

function attach(root: HTMLElement) {
  const title = root.querySelector<HTMLElement>("h1");
  const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-word]"));
  if (!title || nodes.length === 0) return () => {};
  const area = root.closest<HTMLElement>("section") ?? root;
  const chipImg = root.querySelector<HTMLElement>("[data-chip] img");

  const words: BreathingWord[] = nodes.map((el) => {
    const wght = springValue(REST.wght, WORD_SPRING);
    const wdth = springValue(REST.wdth, WORD_SPRING);
    const offWght = wght.on("change", (v) => el.style.setProperty("--wght", v.toFixed(1)));
    const offWdth = wdth.on("change", (v) => el.style.setProperty("--wdth", v.toFixed(2)));
    return {
      el,
      wght,
      wdth,
      box: { left: 0, top: 0, right: 0, bottom: 0 },
      stop: () => {
        offWght();
        offWdth();
        wght.destroy();
        wdth.destroy();
        el.style.removeProperty("--wght");
        el.style.removeProperty("--wdth");
      },
    };
  });

  const driftX = springValue<number>(0, CHIP_SPRING);
  const driftY = springValue<number>(0, CHIP_SPRING);
  const placeChip = () => {
    if (chipImg) chipImg.style.translate = `${driftX.get().toFixed(2)}px ${driftY.get().toFixed(2)}px`;
  };
  const offX = driftX.on("change", placeChip);
  const offY = driftY.on("change", placeChip);

  // Word boxes at rest, in the headline's own layout space (transforms ignored),
  // so the targets stay put while words swell and the entrance plays.
  let em = 1;
  let alive = true;
  const measure = () => {
    if (!alive) return;
    em = parseFloat(getComputedStyle(title).fontSize) || 1;
    for (const word of words) {
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = word.el;
      word.box = {
        left: offsetLeft,
        top: offsetTop,
        right: offsetLeft + offsetWidth,
        bottom: offsetTop + offsetHeight,
      };
    }
  };
  measure();
  document.fonts?.ready.then(measure).catch(() => {});
  const resize = new ResizeObserver(measure);
  resize.observe(title);

  const onMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const rect = title.getBoundingClientRect();
    // The frame may be scaled by the scroll recede; map back to layout pixels.
    const scale = rect.width / (title.offsetWidth || rect.width || 1);
    const x = (event.clientX - rect.left) / scale;
    const y = (event.clientY - rect.top) / scale;

    for (const word of words) {
      const dx = Math.max(word.box.left - x, 0, x - word.box.right) / em;
      const dy = Math.max(word.box.top - y, 0, y - word.box.bottom) / em;
      const pull = Math.exp(-(dx * dx + dy * dy * 1.6) / (2 * REACH * REACH));
      word.wght.set(FAR.wght + (NEAR.wght - FAR.wght) * pull);
      word.wdth.set(FAR.wdth + (NEAR.wdth - FAR.wdth) * pull);
    }

    if (chipImg) {
      const bounds = area.getBoundingClientRect();
      const nx = (event.clientX - bounds.left) / bounds.width - 0.5;
      const ny = (event.clientY - bounds.top) / bounds.height - 0.5;
      driftX.set(-nx * 2 * CHIP_DRIFT);
      driftY.set(-ny * CHIP_DRIFT);
    }
  };

  const onLeave = () => {
    for (const word of words) {
      word.wght.set(REST.wght);
      word.wdth.set(REST.wdth);
    }
    driftX.set(0);
    driftY.set(0);
  };

  area.addEventListener("pointermove", onMove, { passive: true });
  area.addEventListener("pointerleave", onLeave);

  return () => {
    alive = false;
    area.removeEventListener("pointermove", onMove);
    area.removeEventListener("pointerleave", onLeave);
    resize.disconnect();
    for (const word of words) word.stop();
    offX();
    offY();
    driftX.destroy();
    driftY.destroy();
    if (chipImg) chipImg.style.removeProperty("translate");
  };
}

/**
 * The hero headline breathes toward the pointer: words near it swell in weight
 * and width, the rest ease back a little, all on springs. Only the variable
 * font axes change; each line is nowrap on desktop with slack to spare, so
 * the headline never reflows or changes height.
 */
export function HeroBreath({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const media = window.matchMedia(QUERY);
    let detach: (() => void) | null = null;

    const sync = () => {
      detach?.();
      detach = media.matches ? attach(root) : null;
    };

    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      detach?.();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
