import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { ArrowSwap } from "@/components/ui/arrow";
import { SplitReveal } from "@/components/motion/split-reveal";
import { MarketSequence } from "./market-sequence";
import styles from "./market.module.css";

const SECTION_ID = "home-market";

type FigurePart =
  | { kind: "digit"; digit: number; from: number; to: number }
  | { kind: "mark"; mark: string };

type Figure = {
  prefix: string;
  parts: FigurePart[];
  suffix: string;
  /** The suffix was separated by a space in the copy ("855 mijë"). */
  spaced: boolean;
  /** Rough width of the whole figure in em, for the no-JS fit guess. */
  em: number;
};

/**
 * Split a localized figure ("1.35M", "1,35 mln", "855 mijë") into rolling
 * digits and fixed marks, keeping the separators and the suffix exactly as
 * the dictionary writes them.
 */
function parseFigure(value: string): Figure {
  const match = /^(\D*?)(\d(?:[\d.,]*\d)?)(.*)$/.exec(value.trim());
  if (!match) {
    return { prefix: "", parts: [], suffix: value, spaced: false, em: value.length * 0.6 };
  }
  const [, rawPrefix, number, rest] = match;
  const parts: FigurePart[] = [];
  let seenDigit = false;
  for (const char of number) {
    if (/\d/.test(char)) {
      const digit = Number(char);
      // The leading digit counts straight up; the others spin a full turn first.
      parts.push({ kind: "digit", digit, from: seenDigit ? 0 : 10, to: 10 + digit });
      seenDigit = true;
    } else {
      parts.push({ kind: "mark", mark: char });
    }
  }
  const prefix = rawPrefix.trim();
  const suffix = rest.trim();
  const spaced = /^\s/.test(rest);
  const digits = parts.filter((part) => part.kind === "digit").length;
  const marks = parts.length - digits;
  const em =
    digits * 0.74 + marks * 0.36 + (prefix.length + suffix.length) * 0.52 + (spaced ? 0.22 : 0) + 0.08;
  return { prefix, parts, suffix, spaced, em };
}

function StatFigure({ figure }: { figure: Figure }) {
  return (
    <span
      aria-hidden="true"
      data-figure
      className={styles.figure}
      style={{ "--em": figure.em.toFixed(2) } as CSSProperties}
    >
      {figure.prefix ? <span className={styles.affix}>{figure.prefix}</span> : null}
      {figure.parts.map((part, index) =>
        part.kind === "digit" ? (
          <span key={index} className={styles.cell}>
            <span
              data-strip
              data-from={part.from}
              data-to={part.to}
              className={styles.strip}
              style={{ "--final": part.to } as CSSProperties}
            />
          </span>
        ) : (
          <span key={index} data-mark className={styles.mark}>
            {part.mark}
          </span>
        ),
      )}
      {figure.suffix ? (
        <span data-mark data-spaced={figure.spaced || undefined} className={styles.affix}>
          {figure.suffix}
        </span>
      ) : null}
    </span>
  );
}

/**
 * Market reach. Desktop with motion: a sticky stage shows one statistic at a
 * time, fitted to the width, rolling up as it arrives, with a thin segmented
 * progress line. Everywhere else the three figures are stacked and complete.
 */
export function Market({ dict }: { locale: Locale; dict: Dictionary }) {
  const copy = dict.home.market;
  const stats = copy.stats.map((stat) => ({ ...stat, figure: parseFigure(stat.value) }));

  return (
    <section id={SECTION_ID} aria-labelledby={`${SECTION_ID}-title`} className="section-y">
      <div className="page-x">
        <div className="grid grid-cols-12 gap-x-4 gap-y-6 md:gap-x-6">
          <SplitReveal
            as="h2"
            id={`${SECTION_ID}-title`}
            className="type-h2 col-span-12 max-w-[17ch] md:col-span-10 lg:col-span-8"
          >
            {copy.title}
          </SplitReveal>
          <p className="type-lead col-span-12 max-w-[40ch] text-muted md:col-span-7 lg:col-span-5">
            {copy.sub}
          </p>
        </div>

        <MarketSequence className={`${styles.track} mt-14 md:mt-20 lg:mt-12`}>
          <div className={styles.stage}>
            <ul className={styles.stats}>
              {stats.map((stat) => (
                <li key={stat.value} data-stat className={styles.stat}>
                  <div className="grid grid-cols-12 gap-x-4 gap-y-5 md:gap-x-6 lg:gap-y-7">
                    <p className="col-span-12">
                      <StatFigure figure={stat.figure} />
                      <span className="sr-only">{stat.value}</span>
                    </p>
                    <p
                      data-stat-label
                      className="type-statement col-span-12 max-w-[22ch] md:col-span-10 lg:col-span-7"
                    >
                      {stat.label}
                    </p>
                    <p
                      data-stat-source
                      className="type-small col-span-12 text-muted lg:col-span-4 lg:col-start-9 lg:self-end lg:justify-self-end lg:text-right"
                    >
                      <a
                        href={stat.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group ${styles.source}`}
                      >
                        <span className={styles.sourceText}>
                          {dict.common.source}: {stat.source}
                        </span>
                        <ArrowSwap className="size-[0.7em]" />
                        <span className="sr-only"> ({copy.newTab})</span>
                      </a>
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div aria-hidden="true" className={styles.progress}>
              {stats.map((stat) => (
                <span key={stat.value} className={styles.segment}>
                  <span data-progress-fill className={styles.fill} />
                </span>
              ))}
            </div>
          </div>
        </MarketSequence>

        <div className="mt-12 grid grid-cols-12 gap-x-4 md:gap-x-6 lg:mt-14">
          <p className="type-small col-span-12 max-w-[60ch] text-muted md:col-span-8 lg:col-span-5">
            {copy.note}
          </p>
        </div>
      </div>
    </section>
  );
}
