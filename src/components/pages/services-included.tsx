import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { ServiceSlug } from "@/content/services";
import { SplitReveal } from "@/components/motion/split-reveal";
import styles from "./services-detail.module.css";

/**
 * "What is included": a two-column numbered editorial list with tabular markers.
 * Items run down the first column, then the second, so the numbers read in order.
 */
export function ServiceIncluded({ dict, slug }: { dict: Dictionary; slug: ServiceSlug }) {
  const item = dict.services.items[slug];
  const list = item.deliverables;
  const rows = Math.ceil(list.length / 2);

  return (
    <section aria-labelledby="included-title" className="section-y-sm">
      <div className="page-x">
        <div className="grid grid-cols-12 gap-x-4 gap-y-6 md:items-end md:gap-x-6">
          <SplitReveal as="h2" id="included-title" className="type-h2 col-span-12 md:col-span-7">
            {dict.services.includesTitle}
          </SplitReveal>
          <p className="type-lead col-span-12 max-w-[36ch] text-muted md:col-span-4 md:col-start-9">
            {item.short}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-x-4 md:mt-20 md:gap-x-6">
          <ol
            className="col-span-12 md:grid md:grid-flow-col md:grid-cols-2 md:grid-rows-[repeat(var(--rows),auto)] md:gap-x-10 lg:col-span-10 lg:col-start-3 lg:gap-x-16"
            style={{ "--rows": rows } as CSSProperties}
          >
            {list.map((text, index) => {
              const last = index === list.length - 1;
              const columnEnd = index === rows - 1 || last;
              return (
                <li
                  key={text}
                  className={`reveal flex gap-5 border-t border-line py-6 md:gap-7 md:py-8 ${
                    last ? "border-b" : ""
                  } ${columnEnd ? "md:border-b" : "md:border-b-0"}`}
                >
                  <span
                    aria-hidden="true"
                    className={`type-num w-[2.4ch] shrink-0 text-accent-ink ${styles.deliverable}`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.deliverable}>{text}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
