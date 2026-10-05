import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Photo } from "@/components/ui/photo";
import { SplitReveal } from "@/components/motion/split-reveal";
import styles from "./about.module.css";

/** "Made for Albania and Kosovo": the statement, then the city as a wide panorama. */
export function AboutMarket({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="market-title" className="pb-24 lg:pb-40">
      <div className="page-x">
        <div className="grid grid-cols-12 gap-x-4 gap-y-8 md:gap-x-6">
          <SplitReveal
            as="h2"
            id="market-title"
            className="type-h2 col-span-12 max-w-[12ch] md:col-span-6 lg:col-span-5"
          >
            {dict.about.marketTitle}
          </SplitReveal>
          <p
            className={`col-span-12 max-w-[34ch] md:col-span-6 md:pt-3 lg:col-span-6 lg:col-start-7 ${styles.statement}`}
          >
            {dict.about.marketBody}
          </p>
        </div>

        <div className={`mt-14 aspect-[4/3] md:mt-20 md:aspect-[16/9] lg:aspect-[21/9] ${styles.panorama}`}>
          <Photo
            name="city"
            locale={locale}
            sizes="(min-width: 1600px) 1504px, 100vw"
            className="h-full w-full"
            imgClassName={styles.panoramaImg}
          />
        </div>
      </div>
    </section>
  );
}
