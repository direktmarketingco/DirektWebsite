type Direction = "up-right" | "right" | "down-right" | "down" | "left";

const rotation: Record<Direction, number> = {
  "up-right": 0,
  right: 45,
  "down-right": 90,
  down: 135,
  left: 225,
};

/**
 * The brand arrow, cut from the Direkt mark. It is the only glyph on the site:
 * no icon library, no decorative icons.
 */
export function Arrow({
  direction = "up-right",
  className = "size-[0.8em]",
}: {
  direction?: Direction;
  className?: string;
}) {
  return (
    <svg
      viewBox="9.2 9.25 13.6 13.5"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={rotation[direction] ? { transform: `rotate(${rotation[direction]}deg)` } : undefined}
    >
      <path d="M11.3 9.25h11.5v11.5h-3.2v-6.1l-8.1 8.1-2.3-2.3 8.1-8.1h-6z" fill="currentColor" />
    </svg>
  );
}

/**
 * Arrow that exits up-right on hover while a second one slides in behind it.
 * Place inside an element with the `group` class.
 */
export function ArrowSwap({ className = "size-[0.75em]" }: { className?: string }) {
  return (
    <span aria-hidden="true" className="relative inline-flex overflow-hidden">
      <span className="inline-flex transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-[120%] group-hover:-translate-y-[120%]">
        <Arrow className={className} />
      </span>
      <span className="absolute inset-0 inline-flex -translate-x-[120%] translate-y-[120%] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:translate-y-0">
        <Arrow className={className} />
      </span>
    </span>
  );
}
