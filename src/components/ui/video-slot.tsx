"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { videos, type VideoKey } from "@/content/videos";
import { images } from "@/content/images";
import { Icon } from "./icons";

const REDUCED = "(prefers-reduced-motion: reduce)";

/**
 * A muted, looping video from the registry, filling its wrapper. Plays only
 * while on screen, never autoplays for reduced motion, and has a visible
 * pause control (WCAG 2.2.2). Without a file it renders a placeholder.
 */
export function VideoSlot({
  name,
  locale,
  className = "",
  controls,
  tone = "light",
  playing,
  sizes = "100vw",
  eager = false,
}: {
  name: VideoKey;
  locale: Locale;
  /** Wrapper classes: give it a size or aspect ratio and a radius. */
  className?: string;
  /** Labels for the pause button. Omit to hide it (when a parent controls playback). */
  controls?: { pause: string; play: string };
  tone?: "light" | "dark";
  /** Controlled playback from a parent (the hero story player). */
  playing?: boolean;
  /** Responsive sizes hint for the fallback photo. */
  sizes?: string;
  /** Above the fold: load the fallback photo eagerly. */
  eager?: boolean;
}) {
  const video = videos[name];
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "100px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shouldPlay = (playing ?? true) && !paused && visible && !reduced;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (shouldPlay) el.play().catch(() => undefined);
    else el.pause();
  }, [shouldPlay]);

  if (!video.mp4 && video.fallback) {
    const photo = images[video.fallback];
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={photo.src}
          alt={photo.alt[locale]}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className="object-cover"
          style={photo.position ? { objectPosition: photo.position } : undefined}
        />
      </div>
    );
  }

  if (!video.mp4) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden ${
          tone === "dark" ? "bg-[#1a1717] text-band-muted" : "bg-surface-2 text-muted"
        } ${className}`}
        role="img"
        aria-label={video.description[locale]}
        data-placeholder={name}
      >
        {process.env.NODE_ENV !== "production" ? (
          <span className="max-w-[36ch] p-6 text-center text-[0.8125rem] leading-snug">
            {video.brief}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="metadata"
        poster={video.poster ?? undefined}
        aria-label={video.description[locale]}
        className="absolute inset-0 size-full object-cover"
      >
        {video.mobile ? (
          <>
            {video.mobile.webm ? (
              <source src={video.mobile.webm} type="video/webm" media="(max-width: 767px)" />
            ) : null}
            <source src={video.mobile.mp4} type="video/mp4" media="(max-width: 767px)" />
          </>
        ) : null}
        {video.webm ? <source src={video.webm} type="video/webm" /> : null}
        <source src={video.mp4} type="video/mp4" />
      </video>
      {controls && !reduced ? (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? controls.play : controls.pause}
          aria-pressed={paused}
          className={`absolute top-4 right-4 flex size-11 items-center justify-center rounded-full border transition-colors ${
            tone === "dark"
              ? "border-on-band/30 text-on-band hover:bg-on-band/10"
              : "border-line bg-bg text-ink hover:bg-surface-2"
          }`}
        >
          <Icon name={paused ? "play" : "pause"} className="size-5" />
        </button>
      ) : null}
    </div>
  );
}
