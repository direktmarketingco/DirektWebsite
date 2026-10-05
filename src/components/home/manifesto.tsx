import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Arrow } from "@/components/ui/arrow";
import { SplitReveal } from "@/components/motion/split-reveal";
import { ManifestoRows } from "./manifesto-rows";
import styles from "./manifesto.module.css";

/**
 * "Less noise. More customers." A ledger of corrections: each row strikes out
 * what agencies usually sell and puts the real thing next to it. Rendered in
 * its final state on the server; manifesto-rows.tsx scrubs it in on scroll.
 */
export function Manifesto({ dict }: { locale: Locale; dict: Dictionary }) {
  const problem = dict.home.problem;
  const lines = dict.home.manifesto.lines;

  return (
    <section aria-labelledby="home-manifesto-title" className={styles.root}>
      <div className="page-x">
        <div className="grid grid-cols-12 gap-x-4 gap-y-6 md:gap-x-6 lg:items-end">
          <SplitReveal
            as="h2"
            id="home-manifesto-title"
            className="type-h2 col-span-12 max-w-[13ch] md:col-span-8 lg:col-span-7"
          >
            {problem.title}
          </SplitReveal>
          <p className="type-lead col-span-12 max-w-[30ch] text-muted md:col-span-6 lg:col-span-4 lg:col-start-9 lg:pb-[0.35em]">
            {problem.sub}
          </p>
        </div>

        <ManifestoRows className={styles.list}>
          {lines.map((line) => (
            <li
              key={line.from}
              data-row=""
              className={`${styles.row} grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-[0.3em] gap-y-1 border-t border-line lg:grid-cols-12 lg:gap-x-6`}
            >
              <s data-from="" className={`${styles.from} type-statement col-span-2 lg:col-span-4`}>
                <span className="sr-only">{problem.wrongLabel}: </span>
                <span data-from-text="" className="block">
                  {line.from}
                </span>
              </s>
              <span
                data-arrow=""
                aria-hidden="true"
                className={`${styles.arrow} type-statement text-accent-ink lg:col-span-1 lg:justify-self-end`}
              >
                <Arrow className="size-[0.6em]" />
              </span>
              <span data-to="" className={`${styles.to} type-statement block lg:col-span-7`}>
                <span className="sr-only">{problem.rightLabel}: </span>
                {line.to}
              </span>
            </li>
          ))}
        </ManifestoRows>
      </div>
    </section>
  );
}
