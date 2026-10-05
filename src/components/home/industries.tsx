import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { industryImage } from "@/content/images";
import { Photo } from "@/components/ui/photo";
import { SplitReveal } from "@/components/motion/split-reveal";
import { IndustriesStage } from "./industries-stage";
import styles from "./industries.module.css";

/**
 * Six industries as a typographic index: condensed names on hairlines, the
 * detail on the right. On desktop a photo trails the cursor (client leaf);
 * on touch and small screens each row carries its own small photo instead.
 */
export function Industries({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.industries;

  const layers = t.items.map((item) => ({
    id: item.id,
    photo: (
      <Photo
        name={industryImage[item.id]}
        locale={locale}
        sizes="21rem"
        decorative
        className="size-full"
      />
    ),
  }));

  return (
    <section aria-labelledby="industries-title" className="section-y">
      <div className="page-x">
        <div className="grid grid-cols-12 gap-x-4 gap-y-6 md:gap-x-6">
          <SplitReveal
            as="h2"
            id="industries-title"
            className="type-h2 col-span-12 md:col-span-8 lg:col-span-7"
          >
            {t.title}
          </SplitReveal>
          <p className="type-lead col-span-12 max-w-[36ch] text-muted md:col-span-4 md:col-start-9 md:self-end">
            {t.sub}
          </p>
        </div>

        <IndustriesStage layers={layers} className="mt-14 md:mt-20 lg:mt-24">
          <ul className={styles.list}>
            {t.items.map((item) => (
              <li key={item.id} data-industry={item.id} className={`reveal ${styles.row}`}>
                <div className={styles.inner}>
                  <div className={styles.nameBox}>
                    <h3 className={`type-condensed ${styles.name}`}>{item.name}</h3>
                  </div>
                  <div className={styles.meta}>
                    <Photo
                      name={industryImage[item.id]}
                      locale={locale}
                      sizes="6rem"
                      decorative
                      className={`aspect-[4/5] rounded-[var(--radius-card)] ${styles.thumb}`}
                    />
                    <p className={styles.body}>{item.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </IndustriesStage>
      </div>
    </section>
  );
}
