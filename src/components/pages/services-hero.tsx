import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { serviceVisuals, type ServiceSlug } from "@/content/services";
import { whatsappLink } from "@/content/site";
import { localePath, paths } from "@/lib/routes";
import { Photo } from "@/components/ui/photo";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink, TextLink } from "@/components/ui/button";
import styles from "./services-detail.module.css";

/** Words split on the server, each rising out of its own mask (CSS only, no hydration wait). */
function RiseWords({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return words.map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      <span className={styles.word}>
        <span className={styles.wordInner} style={{ "--i": index } as CSSProperties}>
          {word}
        </span>
      </span>
      {index < words.length - 1 ? " " : null}
    </Fragment>
  ));
}

/** Hero split: the service name and intro on the left, a 4:5 photo on the right. */
export function ServiceHero({
  locale,
  dict,
  slug,
}: {
  locale: Locale;
  dict: Dictionary;
  slug: ServiceSlug;
}) {
  const item = dict.services.items[slug];

  return (
    <section aria-labelledby="service-title" className="pt-4 pb-20 md:pt-8 md:pb-28 lg:pt-10 lg:pb-36">
      <div className="page-x grid grid-cols-12 gap-x-4 gap-y-14 md:gap-x-6">
        <div className="col-span-12 flex flex-col lg:col-span-8">
          <Link
            href={localePath(locale, paths.services)}
            className={`group inline-flex w-fit items-center gap-2.5 rounded-full text-[0.975rem] font-[600] text-muted transition-colors duration-300 hover:text-ink ${styles.fadeUp}`}
            style={{ "--delay": "0s" } as CSSProperties}
          >
            <Arrow
              direction="left"
              className="size-3 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1"
            />
            {dict.cta.allServices}
          </Link>

          <h1 id="service-title" className={`type-h1 mt-6 max-w-[13ch] md:mt-8 lg:mt-12 ${styles.title}`}>
            <RiseWords text={item.name} />
          </h1>

          <p
            className={`type-lead mt-8 max-w-[44ch] text-muted md:mt-10 ${styles.fadeUp}`}
            style={{ "--delay": "0.35s" } as CSSProperties}
          >
            {item.intro}
          </p>

          <div
            className={`mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 md:mt-12 ${styles.fadeUp}`}
            style={{ "--delay": "0.5s" } as CSSProperties}
          >
            <ButtonLink href={localePath(locale, paths.contact)} size="lg">
              {dict.cta.audit}
            </ButtonLink>
            <TextLink href={whatsappLink()} className="text-[1.0625rem]">
              {dict.cta.whatsapp}
            </TextLink>
          </div>
        </div>

        <div className="col-span-12 sm:col-span-10 sm:col-start-2 md:col-span-7 md:col-start-6 lg:col-span-4 lg:col-start-9 lg:pt-24">
          <div className={`aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] ${styles.photoOpen}`}>
            <Photo
              name={serviceVisuals[slug].image}
              locale={locale}
              sizes="(min-width: 1024px) 32vw, (min-width: 768px) 58vw, 92vw"
              eager
              className="h-full w-full"
              imgClassName={styles.photoSettle}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
