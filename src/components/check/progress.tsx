import { motion } from "motion/react";
import type { AreaGroup } from "./quiz-model";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * A thin line in three segments, one per area, sized by how many questions
 * each area has. Decorative: progress is announced in words by the quiz.
 */
export function Progress({
  groups,
  done,
  reduce,
  className = "",
}: {
  groups: AreaGroup[];
  /** Questions completed so far. */
  done: number;
  reduce: boolean;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`flex gap-1.5 ${className}`}>
      {groups.map((group) => {
        const filled = Math.min(Math.max((done - group.start) / group.count, 0), 1);
        return (
          <span
            key={group.key}
            className="relative block h-[2px] min-w-0 basis-0 overflow-hidden bg-line"
            style={{ flexGrow: group.count }}
          >
            <motion.span
              className="absolute inset-0 block origin-left bg-ink"
              initial={false}
              animate={{ scaleX: filled }}
              transition={{ duration: reduce ? 0 : 0.7, ease }}
            />
          </span>
        );
      })}
    </div>
  );
}
