"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import styles from "./industries.module.css";

type Layer = { id: string; photo: ReactNode };

const ease = [0.16, 1, 0.3, 1] as const;
// Overdamped springs: the photo lags behind the cursor and settles without bouncing.
const follow = { stiffness: 150, damping: 22, mass: 0.5 };
const lean = { stiffness: 200, damping: 26, mass: 0.5 };

/**
 * Pointer layer for the industries index. The list itself is server-rendered
 * and passed in as children; this leaf only adds the photo that trails a mouse
 * cursor (springs on fixed coordinates, so scrolling never detaches it), leans
 * into the direction of travel and crossfades between industries. The photo
 * is decorative and hidden by CSS on touch and small screens.
 */
export function IndustriesStage({
  layers,
  className = "",
  children,
}: {
  layers: Layer[];
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Mount the photos shortly before the list scrolls into view, not on page load.
  const near = useInView(ref, { once: true, margin: "600px 0px" });
  const reduce = useReducedMotion();

  const [current, setCurrent] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const hovered = useRef<string | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, follow);
  const springY = useSpring(y, follow);
  const velocityX = useVelocity(springX);
  const tilt = useTransform(velocityX, [-2200, 0, 2200], [-8, 0, 8], { clamp: true });
  const rotate = useSpring(tilt, lean);

  function track(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const row = (event.target as Element).closest<HTMLElement>("[data-industry]");
    const id = row?.dataset.industry ?? null;

    if (id && !hovered.current) {
      // Entering the list: start at the cursor instead of flying in from the last spot.
      springX.jump(event.clientX);
      springY.jump(event.clientY);
    }
    x.set(event.clientX);
    y.set(event.clientY);

    if (id === hovered.current) return;
    hovered.current = id;
    setVisible(id !== null);
    if (id) setCurrent(id);
  }

  function leave() {
    hovered.current = null;
    setVisible(false);
  }

  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={track}
      onPointerOver={track}
      onPointerLeave={leave}
    >
      {children}
      <motion.div
        aria-hidden="true"
        className={styles.follower}
        style={{
          x: reduce ? x : springX,
          y: reduce ? y : springY,
          rotate: reduce ? 0 : rotate,
        }}
      >
        <motion.div
          className={styles.card}
          initial={false}
          animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.55 }}
          transition={{ duration: reduce ? 0 : 0.55, ease }}
        >
          {near
            ? layers.map((layer) => (
                <div
                  key={layer.id}
                  className={styles.layer}
                  data-active={layer.id === current || undefined}
                >
                  {layer.photo}
                </div>
              ))
            : null}
        </motion.div>
      </motion.div>
    </div>
  );
}
