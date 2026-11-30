"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { Icon } from "@/components/ui/icons";

export type StoryService = {
  slug: string;
  name: string;
  story: string;
  problem: string;
  included: readonly string[];
  outcome: string;
  href: string;
  image: { src: string; alt: string; position?: string };
};

type Labels = {
  viewer: string;
  close: string;
  prev: string;
  next: string;
  pause: string;
  play: string;
  problem: string;
  included: string;
  outcome: string;
  open: string;
  audit: string;
};

const FRAMES = 3;
const FRAME_SECONDS = 6;
const REDUCED = "(prefers-reduced-motion: reduce)";

/**
 * Story circles plus the story viewer (a native modal <dialog>).
 * Viewer: three frames per service (problem, what we do, what you get),
 * auto-advancing; tap the left or right half, use the arrow keys or the
 * buttons to move; Esc closes. Seen services get a grey ring.
 */
export function StoryRail({
  services,
  labels,
  auditHref,
}: {
  services: StoryService[];
  labels: Labels;
  auditHref: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [frame, setFrame] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState<Set<string>>(() => new Set());
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const show = (i: number, f = 0) => {
    setOpen(i);
    setFrame(f);
    setSeen((prev) => new Set(prev).add(services[i].slug));
  };

  const close = () => {
    dialogRef.current?.close();
  };

  const forward = () => {
    if (open === null) return;
    if (frame < FRAMES - 1) setFrame(frame + 1);
    else if (open < services.length - 1) show(open + 1);
    else close();
  };

  const back = () => {
    if (open === null) return;
    if (frame > 0) setFrame(frame - 1);
    else if (open > 0) show(open - 1, FRAMES - 1);
  };

  const onCircle = (e: MouseEvent<HTMLAnchorElement>, i: number) => {
    // Modifier clicks still open the service page.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    show(i);
    setPaused(false);
    dialogRef.current?.showModal();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      forward();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      back();
    }
  };

  const running = open !== null && !paused && !reduced;
  const service = open !== null ? services[open] : null;

  return (
    <>
      <ul className="rail mt-8 flex gap-5 overflow-x-auto px-5 pb-2 md:mt-12 md:gap-8 md:px-8 xl:mx-auto xl:max-w-[1280px] xl:px-12">
        {services.map((s, i) => (
          <li key={s.slug} className="shrink-0">
            <Link
              href={s.href}
              onClick={(e) => onCircle(e, i)}
              className="group flex w-[84px] flex-col items-center gap-2.5 rounded-xl md:w-[112px]"
            >
              <span
                className={`block size-[78px] rounded-full border-[3px] p-[3px] transition-colors duration-200 md:size-[106px] md:p-1 ${
                  seen.has(s.slug) ? "border-line" : "border-accent"
                }`}
              >
                <span className="relative block size-full overflow-hidden rounded-full bg-surface-2">
                  <Image
                    src={s.image.src}
                    alt=""
                    fill
                    sizes="106px"
                    className="object-cover transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.06]"
                    style={s.image.position ? { objectPosition: s.image.position } : undefined}
                  />
                </span>
              </span>
              <span className="text-center text-[0.8125rem] leading-tight font-[620] md:text-[0.9375rem]">
                {s.story}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onKeyDown={onKeyDown}
        aria-label={service ? labels.viewer.replace("{name}", service.name) : undefined}
        className="m-auto h-[min(100dvh,860px)] max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-ink/85 md:h-[min(92dvh,860px)] md:w-auto"
      >
        {service ? (
          <div className="flex h-full items-center justify-center gap-4">
            <button
              type="button"
              onClick={back}
              aria-label={labels.prev}
              className="hidden size-12 shrink-0 items-center justify-center rounded-full bg-bg/15 text-on-band transition-colors hover:bg-bg/25 md:flex"
            >
              <Icon name="chevronLeft" />
            </button>

            <div className="relative flex h-full w-full flex-col overflow-hidden bg-ink text-on-band md:aspect-[9/16] md:h-full md:w-auto md:rounded-[var(--radius-lg)] md:shadow-float">
              {/* Progress segments. */}
              <div className="absolute inset-x-0 top-0 z-20 flex gap-1.5 px-3 pt-3">
                {Array.from({ length: FRAMES }, (_, i) => (
                  <span key={i} className="relative block h-[3px] flex-1 overflow-hidden rounded-full bg-on-band/30">
                    <span
                      key={i === frame ? `run-${open}-${frame}` : `idle-${i}`}
                      onAnimationEnd={i === frame && running ? forward : undefined}
                      className="absolute inset-0 origin-left rounded-full bg-on-band"
                      style={
                        i < frame || (i === frame && reduced)
                          ? { transform: "scaleX(1)" }
                          : i === frame
                            ? {
                                animation: `segment-fill ${FRAME_SECONDS}s linear both`,
                                animationPlayState: running ? "running" : "paused",
                              }
                            : { transform: "scaleX(0)" }
                      }
                    />
                  </span>
                ))}
              </div>

              {/* Header. */}
              <div className="absolute inset-x-0 top-5 z-20 flex items-center justify-between gap-3 px-3 pt-2">
                <p className="flex min-w-0 items-center gap-2 text-[0.875rem]">
                  <span className="relative block size-8 shrink-0 overflow-hidden rounded-full">
                    <Image src={service.image.src} alt="" fill sizes="32px" className="object-cover" />
                  </span>
                  <strong className="truncate font-[650]">{service.story}</strong>
                </p>
                <div className="flex shrink-0 items-center gap-1">
                  {!reduced ? (
                    <button
                      type="button"
                      onClick={() => setPaused((p) => !p)}
                      aria-label={paused ? labels.play : labels.pause}
                      aria-pressed={paused}
                      className="flex size-11 items-center justify-center rounded-full hover:bg-on-band/10"
                    >
                      <Icon name={paused ? "play" : "pause"} className="size-5" />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={close}
                    aria-label={labels.close}
                    className="flex size-11 items-center justify-center rounded-full hover:bg-on-band/10"
                  >
                    <Icon name="close" />
                  </button>
                </div>
              </div>

              {/* Frames. */}
              <div className="relative flex-1" aria-live="polite">
                {frame === 0 ? (
                  <div className="flex h-full flex-col justify-center bg-accent px-6 pt-24 pb-10 text-on-accent">
                    <p className="text-[0.9375rem] font-[600] opacity-85">{labels.problem}</p>
                    <p className="mt-4 text-[clamp(1.75rem,1.2rem+2vw,2.5rem)] leading-[1.08] font-[760] tracking-[-0.03em] [font-stretch:110%]">
                      “{service.problem}”
                    </p>
                  </div>
                ) : null}
                {frame === 1 ? (
                  <div className="flex h-full flex-col">
                    <div className="relative h-[45%] shrink-0">
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        fill
                        sizes="(min-width: 768px) 480px, 100vw"
                        className="object-cover"
                        style={service.image.position ? { objectPosition: service.image.position } : undefined}
                      />
                      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/70 to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col justify-center px-6 py-6">
                      <p className="text-[0.9375rem] font-[600] text-band-muted">{labels.included}</p>
                      <ul className="mt-3 flex flex-col gap-3">
                        {service.included.map((line) => (
                          <li key={line} className="border-t border-band-line pt-3 text-[1.0625rem] leading-snug font-[560]">
                            {line}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : null}
                {frame === 2 ? (
                  <div className="flex h-full flex-col justify-center bg-bg px-6 pt-24 pb-10 text-ink">
                    <p className="text-[0.9375rem] font-[600] text-muted">{labels.outcome}</p>
                    <p className="mt-4 text-[clamp(1.5rem,1.1rem+1.6vw,2.125rem)] leading-[1.12] font-[740] tracking-[-0.025em] [font-stretch:108%]">
                      {service.outcome}
                    </p>
                    <div className="relative z-20 mt-8 flex flex-col gap-3">
                      <Link
                        href={service.href}
                        className="flex h-12 items-center justify-center rounded-full bg-accent px-6 font-[640] text-on-accent transition-colors hover:bg-accent-ink"
                      >
                        {labels.open}
                      </Link>
                      <Link
                        href={auditHref}
                        className="flex h-12 items-center justify-center rounded-full border-[1.5px] border-ink/30 px-6 font-[640] transition-colors hover:border-ink"
                      >
                        {labels.audit}
                      </Link>
                    </div>
                  </div>
                ) : null}

                {/* Tap zones (pointer only; keyboard uses the buttons and arrow keys). */}
                <button
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  onClick={back}
                  className={`absolute top-16 left-0 w-1/3 ${frame === 2 ? "bottom-1/2" : "bottom-0"}`}
                />
                <button
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  onClick={forward}
                  className={`absolute top-16 right-0 w-2/3 ${frame === 2 ? "bottom-1/2" : "bottom-0"}`}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={forward}
              aria-label={labels.next}
              className="hidden size-12 shrink-0 items-center justify-center rounded-full bg-bg/15 text-on-band transition-colors hover:bg-bg/25 md:flex"
            >
              <Icon name="chevronRight" />
            </button>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
