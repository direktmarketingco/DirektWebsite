"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { VideoKey } from "@/content/videos";
import { videos } from "@/content/videos";
import { VideoSlot } from "@/components/ui/video-slot";
import { Icon } from "@/components/ui/icons";
import { Avatar } from "@/components/ui/logo";

const SEGMENT_SECONDS = 7;
const REDUCED = "(prefers-reduced-motion: reduce)";

type Segment = { video: VideoKey; label: string };

/**
 * The hero as a story: progress segments on top, one clip per segment, the
 * logo animation first. The page's one orchestrated motion moment
 * (docs/DESIGN.md section 9). With reduced motion it holds on the first
 * segment and only moves when the visitor picks a segment.
 */
export function HeroStoryPlayer({
  locale,
  segments,
  labels,
  children,
}: {
  locale: Locale;
  segments: Segment[];
  labels: { name: string; pause: string; play: string; segment: string };
  /** Server-rendered headline, text and actions, laid over the media. */
  children: ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const running = !paused && !reduced;
  const next = () => setIndex((i) => (i + 1) % segments.length);
  const current = segments[index];

  return (
    <div className="relative flex min-h-[calc(100svh-var(--header-h)-var(--tabbar-h)-var(--frame-gap))] flex-col overflow-hidden rounded-[var(--radius-lg)] bg-hero md:min-h-[min(860px,calc(100svh-var(--header-h)-var(--frame-gap)))]">
      {/* Media: one layer per segment, the current one visible. */}
      <div className="absolute inset-0" aria-hidden={false}>
        {segments.map((segment, i) => {
          const active = i === index;
          const hasFile = Boolean(videos[segment.video].mp4);
          return (
            <div
              key={segment.video}
              className={`absolute inset-0 transition-opacity duration-[400ms] ease-[var(--ease-out)] ${
                active ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={!active}
            >
              {segment.video === "heroLogo" && hasFile ? (
                <LogoReveal active={active} reduced={reduced} label={videos.heroLogo.description[locale]} />
              ) : (
                <VideoSlot name={segment.video} locale={locale} className="size-full" playing={active && running} />
              )}
            </div>
          );
        })}
        {/* Keeps the headline readable over any clip. */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-hero via-hero/80 to-transparent" />
      </div>

      {/* Story chrome: segments, name, pause. */}
      <div className="relative z-10 px-4 pt-3 md:px-8 md:pt-5">
        <div className="flex gap-1.5">
          {segments.map((segment, i) => (
            <button
              key={segment.video}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={labels.segment.replace("{n}", String(i + 1)).replace("{total}", String(segments.length))}
              aria-current={i === index ? "step" : undefined}
              className="group flex h-6 flex-1 items-center"
            >
              <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-ink/15">
                <span
                  key={i === index ? `run-${index}` : `idle-${i}`}
                  onAnimationEnd={i === index && running ? next : undefined}
                  className="absolute inset-0 origin-left rounded-full bg-ink"
                  style={
                    i < index
                      ? { transform: "scaleX(1)" }
                      : i === index
                        ? reduced
                          ? { transform: "scaleX(1)" }
                          : {
                              animation: `segment-fill ${SEGMENT_SECONDS}s linear both`,
                              animationPlayState: running ? "running" : "paused",
                            }
                        : { transform: "scaleX(0)" }
                  }
                />
              </span>
            </button>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between gap-4">
          <p className="flex items-center gap-2.5 text-[0.875rem]">
            <Avatar ring className="size-9" />
            <strong className="font-[680]">{labels.name}</strong>
            <span className="text-muted" aria-live="polite">
              {current.label}
            </span>
          </p>
          {!reduced ? (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? labels.play : labels.pause}
              aria-pressed={paused}
              className="flex size-11 items-center justify-center rounded-full border border-line bg-bg text-ink transition-colors hover:bg-surface-2"
            >
              <Icon name={paused ? "play" : "pause"} className="size-5" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="relative z-10 mt-auto">{children}</div>
    </div>
  );
}

/**
 * The client's logo reveal. Plays once from the start each time its segment
 * becomes active and holds on the full logo. Shown whole and centred above the
 * headline, its edges faded into the hero background (same #f9f9f9).
 * Reduced motion: the final frame (poster) only.
 */
function LogoReveal({ active, reduced, label }: { active: boolean; reduced: boolean; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const video = videos.heroLogo;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    if (active) {
      el.currentTime = 0;
      el.play().catch(() => undefined);
    } else {
      el.pause();
    }
  }, [active, reduced]);

  return (
    <video
      ref={ref}
      muted
      playsInline
      preload="auto"
      poster={video.poster ?? undefined}
      aria-label={label}
      className="absolute top-14 left-1/2 aspect-video w-full max-w-[760px] -translate-x-1/2 object-contain [mask-image:radial-gradient(ellipse_70%_65%_at_50%_50%,#000_55%,transparent_100%)] md:top-16 md:w-[62%] lg:top-10"
    >
      <source src={video.mp4 ?? undefined} type="video/mp4" />
    </video>
  );
}
