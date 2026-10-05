import type { Dictionary } from "@/i18n/dictionaries";
import type { ServiceSlug } from "@/content/services";
import { Arrow } from "@/components/ui/arrow";
import styles from "./services-detail.module.css";

/**
 * "A good fit if" and "What you get" as two large statements on the ink band.
 * The situation today reads dimmed; the brand arrow leads to the outcome, which
 * wipes in at full strength.
 */
export function ServiceFit({ dict, slug }: { dict: Dictionary; slug: ServiceSlug }) {
  const item = dict.services.items[slug];

  return (
    <section aria-labelledby="fit-title" className="frame bg-band text-on-band">
      <div className="page-x section-y grid grid-cols-12 gap-x-4 md:gap-x-6">
        <div className="col-span-12 lg:col-span-7">
          <h2 id="fit-title" className="flex items-center gap-3 text-[1rem] font-[620] text-band-muted">
            <span aria-hidden="true" className="h-px w-8 bg-band-line" />
            {dict.services.goodForTitle}
          </h2>
          <p className="type-statement mt-6 max-w-[24ch] text-band-muted md:mt-8">{item.goodFor}</p>
        </div>

        {/* From the situation to the outcome: down on mobile, across on desktop. */}
        <div
          aria-hidden="true"
          className="col-span-12 flex py-12 md:py-16 lg:col-span-3 lg:col-start-1 lg:mt-24 lg:justify-end lg:py-0 lg:pt-12 lg:pr-6"
        >
          <span className={`inline-flex text-accent ${styles.arrowIn}`}>
            <span className="inline-flex rotate-[135deg] lg:rotate-45">
              <Arrow className="size-16 md:size-24 lg:size-28" />
            </span>
          </span>
        </div>

        <div className="col-span-12 border-t border-band-line pt-8 md:pt-10 lg:col-span-8 lg:col-start-5 lg:mt-24">
          <h2 id="outcome-title" className="flex items-center gap-3 text-[1rem] font-[620] text-band-muted">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            {dict.services.outcomeTitle}
          </h2>
          <p className={`type-statement mt-6 max-w-[26ch] text-on-band md:mt-8 ${styles.wipe}`}>
            {item.outcome}
          </p>
        </div>
      </div>
    </section>
  );
}
