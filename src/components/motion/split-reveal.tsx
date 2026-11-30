import type { ElementType, ReactNode } from "react";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  /** Kept for v1 call sites; ignored. */
  delay?: number;
  /** Kept for v1 call sites; ignored. */
  start?: string;
};

/**
 * v2: headlines no longer animate on scroll (docs/DESIGN.md section 9: one
 * orchestrated moment per page, the hero). This renders the plain element so
 * existing call sites keep working.
 */
export function SplitReveal({ as: Tag = "div", children, className, id }: Props) {
  return (
    <Tag id={id} className={className}>
      {children}
    </Tag>
  );
}
