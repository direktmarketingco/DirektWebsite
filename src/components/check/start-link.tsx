"use client";

import type { MouseEvent } from "react";
import { ArrowSwap } from "@/components/ui/arrow";
import { buttonClasses } from "@/components/ui/button";
import { getLenis } from "@/components/motion/smooth-scroll";

/**
 * "Start the check": a plain in-page link that works without JavaScript. With
 * it, the page glides to the quiz and focus lands on the current question.
 */
export function StartLink({
  target,
  label,
  className = "",
}: {
  /** id of the quiz section. */
  target: string;
  label: string;
  className?: string;
}) {
  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    const stage = document.getElementById(target);
    if (!stage) return;
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(stage, { immediate: reduce });
    else stage.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    stage.querySelector<HTMLElement>("[data-step-heading]")?.focus({ preventScroll: true });
  }

  return (
    <a href={`#${target}`} onClick={onClick} className={buttonClasses("accent", "lg", className)}>
      <span>{label}</span>
      <ArrowSwap />
    </a>
  );
}
