type LogoProps = { className?: string; withText?: boolean; label?: string };

/** Accent tile with an up-right arrow: "direct" as a mark. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="9" fill="var(--c-accent)" />
      <path
        d="M11.3 9.25h11.5v11.5h-3.2v-6.1l-8.1 8.1-2.3-2.3 8.1-8.1h-6z"
        fill="var(--c-on-accent)"
      />
    </svg>
  );
}

export function Logo({ className, withText = true, label = "Direkt Marketing" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark className="size-8 shrink-0" />
      {withText ? (
        <span
          aria-hidden="true"
          className="text-[1.375rem] leading-none font-[800] tracking-[-0.04em] [font-stretch:125%]"
        >
          direkt
        </span>
      ) : null}
      <span className="sr-only">{label}</span>
    </span>
  );
}
