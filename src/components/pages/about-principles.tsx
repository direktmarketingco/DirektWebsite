import type { Dictionary } from "@/i18n/dictionaries";
import { SplitReveal } from "@/components/motion/split-reveal";
import styles from "./about.module.css";

/**
 * "How we work": four principles as a 2 x 2 editorial composition. No boxes:
 * a hairline cross divides the four, the section title holds the left margin.
 */
export function AboutPrinciples({ dict }: { dict: Dictionary }) {
  const principles = dict.about.principles;

  return (
    <section aria-labelledby="principles-title" className="section-y">
      <div className="page-x grid grid-cols-12 gap-x-4 gap-y-14 md:gap-x-6">
        <div className="col-span-12 lg:col-span-4">
          <SplitReveal
            as="h2"
            id="principles-title"
            className="type-h2 max-w-[10ch] lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]"
          >
            {dict.about.principlesTitle}
          </SplitReveal>
        </div>

        <ul className="col-span-12 grid border-b border-line md:grid-cols-2 lg:col-span-8 lg:col-start-5">
          {principles.map((principle, index) => {
            const right = index % 2 === 1;
            return (
              <li
                key={principle.title}
                className={`reveal border-t border-line pt-7 pb-12 md:pt-9 md:pb-20 ${styles.principle} ${
                  right ? "md:border-l md:pl-10 lg:pl-14" : "md:pr-10 lg:pr-14"
                }`}
              >
                <h3 className={`max-w-[14ch] ${styles.principleTitle}`}>{principle.title}</h3>
                <p className="type-lead mt-6 max-w-[34ch] text-muted md:mt-8">{principle.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
