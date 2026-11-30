/**
 * The Direkt Marketing logo (traced from the client's logo reveal, red gradient D
 * #E4002B to #A80020, wordmark #121316). Files live in /public/brand so the
 * browser caches them once for every page.
 */

/** The D mark alone, e.g. avatars and small spaces. */
export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static SVG, no optimisation needed
    <img src="/brand/direkt-mark.svg" alt="" aria-hidden="true" width={32} height={32} className={className} />
  );
}

/** Full logo: D mark + DIREKT MARKETING. Height drives the size (aspect 3.27:1). */
export function Logo({
  className = "h-9 w-auto md:h-10",
  label = "Direkt Marketing",
}: {
  className?: string;
  label?: string;
  /** Kept for v1 call sites; the real logo always includes the wordmark. */
  withText?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static SVG, no optimisation needed
    <img src="/brand/direkt-logo.svg" alt={label} width={2328} height={711} className={className} />
  );
}

/**
 * Social-app avatar: the D mark in a white circle with a hairline, used as the
 * "profile picture" on posts, the poll, chat bubbles and the story header.
 */
export function Avatar({ className = "size-8", ring = false }: { className?: string; ring?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative block shrink-0 rounded-full bg-bg ${
        ring ? "border-2 border-accent p-[2px]" : "border border-line"
      } ${className}`}
    >
      <span className="flex size-full items-center justify-center rounded-full bg-bg">
        <LogoMark className="size-[62%]" />
      </span>
    </span>
  );
}
