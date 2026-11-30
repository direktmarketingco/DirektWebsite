import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowSwap } from "./arrow";

/**
 * Buttons are pills (docs/DESIGN.md section 8).
 * - primary:  red, the one main action of a screen (free audit, send)
 * - ink:      black, the second strongest action
 * - onAccent: white pill with ink text, used on the red band
 * - outline:  quiet secondary action on any surface (inherits text color)
 * `accent` is the v1 name for the red button and maps to primary.
 */
type Variant = "primary" | "accent" | "ink" | "onAccent" | "outline";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 rounded-full font-[640] tracking-[-0.01em] whitespace-nowrap transition-[transform,background-color,border-color,color] duration-200 ease-[var(--ease-out)] active:scale-[0.97] active:duration-[120ms]";

const red = "bg-accent text-on-accent hover:bg-accent-ink";

const variants: Record<Variant, string> = {
  primary: red,
  accent: red,
  ink: "bg-ink text-bg hover:bg-ink/85",
  onAccent: "bg-bg text-ink hover:bg-bg/90",
  outline: "border-[1.5px] border-current/30 hover:border-current",
};

const sizes: Record<Size, string> = {
  md: "h-12 px-6 text-[0.975rem]",
  lg: "h-14 px-7 text-[1.0625rem]",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Show the brand arrow. Off by default in v2: arrows on every button read as template chrome. */
  arrow?: boolean;
  children: ReactNode;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  arrow = false,
  children,
  ...props
}: ButtonLinkProps) {
  const href = String(props.href);
  const external = /^https?:/.test(href);
  return (
    <Link
      {...props}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={buttonClasses(variant, size, className)}
    >
      <span>{children}</span>
      {arrow ? <ArrowSwap /> : null}
    </Link>
  );
}

/** Text link with a steady underline that thickens on hover. */
export function TextLink({
  className = "",
  children,
  arrow = false,
  ...props
}: Omit<ComponentProps<typeof Link>, "className"> & {
  className?: string;
  arrow?: boolean;
  children: ReactNode;
}) {
  const href = String(props.href);
  const external = /^https?:/.test(href);
  return (
    <Link
      {...props}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center gap-2 font-[620] underline decoration-1 underline-offset-[5px] transition-[text-decoration-thickness,color] duration-200 hover:decoration-2 ${className}`}
    >
      <span>{children}</span>
      {arrow ? <ArrowSwap /> : null}
    </Link>
  );
}
