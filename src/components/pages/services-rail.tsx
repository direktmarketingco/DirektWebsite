import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { serviceSlugs, serviceVisuals, type ServiceSlug } from "@/content/services";
import { localePath, paths } from "@/lib/routes";
import { Photo } from "@/components/ui/photo";
import { ArrowSwap } from "@/components/ui/arrow";
import { TextLink } from "@/components/ui/button";
import { SplitReveal } from "@/components/motion/split-reveal";
import { ServicesRailControls } from "./services-rail-controls";
import tile from "./services-tile.module.css";
import styles from "./services-detail.module.css";

const RAIL_ID = "other-services-rail";

/** The other four services as a full-bleed horizontal rail of photos. */
export function ServicesRail({
  locale,
  dict,
  current,
}: {
  locale: Locale;
  dict: Dictionary;
  current: ServiceSlug;
}) {
  const others = serviceSlugs.filter((slug) => slug !== current);

  return (
    <section aria-labelledby="other-title" className={`section-y-sm ${styles.railScope}`}>
      <div className="page-x flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <SplitReveal as="h2" id="other-title" className="type-h2 max-w-[14ch]">
          {dict.services.otherTitle}
        </SplitReveal>
        <div className="flex items-center gap-8">
          <TextLink href={localePath(locale, paths.services)} arrow className="hidden text-[1.0625rem] md:inline-flex">
            {dict.cta.allServices}
          </TextLink>
          <ServicesRailControls
            railId={RAIL_ID}
            prevLabel={dict.innerPages.railPrev}
            nextLabel={dict.innerPages.railNext}
          />
        </div>
      </div>

      {/* Mostly sideways wheel and trackpad gestures scroll the rail natively; Lenis keeps the vertical ones. */}
      <ul id={RAIL_ID} data-lenis-prevent-horizontal className={`rail mt-10 md:mt-14 ${styles.rail}`}>
        {others.map((slug) => {
          const item = dict.services.items[slug];
          return (
            <li key={slug} className={styles.railItem}>
              <Link href={localePath(locale, paths.service(slug))} className={`group ${tile.tile}`}>
                <div className={`${tile.mask} aspect-[4/5]`}>
                  <div className={tile.zoom}>
                    <Photo
                      name={serviceVisuals[slug].image}
                      locale={locale}
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 42vw, 78vw"
                      className="h-full w-full"
                      imgClassName={tile.driftX}
                    />
                  </div>
                </div>
                <div className="mt-5 flex items-start justify-between gap-5">
                  <h3 className="type-h3 max-w-[18ch]">
                    <span className={tile.name}>{item.name}</span>
                  </h3>
                  <span className="mt-[0.3em] shrink-0 text-[1.25rem]">
                    <ArrowSwap />
                  </span>
                </div>
                <p className="mt-2.5 max-w-[38ch] text-[1rem] leading-[1.5] text-pretty text-muted">
                  {item.short}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>

      <div aria-hidden="true" className={`page-x mt-10 md:mt-12 ${styles.progress}`}>
        <div className="relative h-px overflow-hidden bg-line">
          <div className={`absolute inset-0 bg-ink ${styles.progressBar}`} />
        </div>
      </div>
    </section>
  );
}
