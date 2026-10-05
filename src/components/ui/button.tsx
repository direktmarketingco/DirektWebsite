import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowSwap } from "./arrow";

/**
 * Buttons are full pills. Four variants, one per surface:
 * - primary: ink on paper sections, the default call to action
 * - accent:  red, for paper sections that need the strongest pull
 * - onAccent: light pill with red text, used inside red frames
 * - outline: secondary action on any surface (inherits text color)
 */
type Variant = "primary" | "accent" | "onAccent" | "outline";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-3 rounded-full font-[640] tracking-[-0.01em] whitespace-nowrap transition-[transform,background-color,border-color,color] duration-300 ease-[var(--ease-out-expo)] active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-bg hover:bg-accent hover:text-on-accent",
  accent: "bg-accent text-on-accent hover:bg-ink hover:text-bg",
  onAccent: "bg-on-accent text-accent hover:bg-bg hover:text-ink",
  outline: "border border-current/25 hover:border-current",
};

const sizes: Record<Size, string> = {
  md: "h-12 px-6 text-[0.975rem]",
  lg: "h-14 px-7 text-[1.0625rem] md:h-16 md:px-8 md:text-lg",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Show the brand arrow. Default true. */
  arrow?: boolean;
  children: ReactNode;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  arrow = true,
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

/** Text link whose underline withdraws on hover. */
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
      className={`group inline-flex items-center gap-2 font-[600] ${className}`}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-[var(--ease-out-expo)] group-hover:bg-[length:0%_1px] group-hover:bg-right-bottom">
        {children}
      </span>
      {arrow ? <ArrowSwap /> : null}
    </Link>
  );
}
