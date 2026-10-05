import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { serviceSlugs, serviceVisuals } from "@/content/services";
import { localePath, paths } from "@/lib/routes";
import { Photo } from "@/components/ui/photo";
import { TextLink } from "@/components/ui/button";
import { SplitReveal } from "@/components/motion/split-reveal";
import { ServicesShowcaseIndex } from "./services-showcase-index";
import styles from "./services-showcase.module.css";

const SECTION_ID = "home-services";

/**
 * Services on the ink band. Desktop: the five names stay in a sticky column and
 * light up as their panel passes; the panels carry photo, promise and the first
 * deliverables. Below lg every service is a self-contained stacked block.
 */
export function ServicesShowcase({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const copy = dict.home.services;
  const items = serviceSlugs.map((slug) => ({
    slug,
    id: `${SECTION_ID}-${slug}`,
    href: localePath(locale, paths.service(slug)),
    service: dict.services.items[slug],
  }));

  return (
    <section
      id={SECTION_ID}
      aria-labelledby={`${SECTION_ID}-title`}
      className="frame section-y bg-band text-on-band"
    >
      <div className="page-x">
        <header className="grid grid-cols-12 gap-x-4 gap-y-8 md:gap-x-6">
          <SplitReveal
            as="h2"
            id={`${SECTION_ID}-title`}
            className="type-h2 col-span-12 max-w-[15ch] md:col-span-10 lg:col-span-7"
          >
            {copy.title}
          </SplitReveal>
          <div className="col-span-12 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="type-lead max-w-[38ch] text-band-muted">{copy.sub}</p>
            <TextLink
              href={localePath(locale, paths.services)}
              arrow
              className="mt-7 text-on-band"
            >
              {dict.cta.allServices}
            </TextLink>
          </div>
        </header>

        <div className="mt-16 grid grid-cols-12 gap-x-4 md:mt-24 md:gap-x-6 lg:mt-12">
          <ServicesShowcaseIndex
            sectionId={SECTION_ID}
            label={copy.indexLabel}
            items={items.map(({ id, service }) => ({ id, name: service.name }))}
            className="hidden self-start lg:sticky lg:top-0 lg:col-span-6 lg:flex lg:h-svh lg:flex-col lg:justify-center"
          />

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            {items.map(({ slug, id, href, service }, index) => (
              <article
                key={slug}
                id={id}
                data-service-panel
                aria-labelledby={`${id}-name`}
                className={`${styles.panel} mt-14 border-t border-band-line pt-10 first:mt-0 first:border-t-0 first:pt-0 md:mt-20 md:grid md:grid-cols-12 md:gap-x-6 md:pt-14 lg:mt-0 lg:flex lg:min-h-[88svh] lg:flex-col lg:justify-center lg:border-t-0 lg:py-[7svh] lg:first:pt-[7svh]`}
              >
                <h3 id={`${id}-name`} className={`${styles.panelName} md:col-span-12 lg:sr-only`}>
                  {service.name}
                </h3>

                <div
                  data-panel-photo
                  className={`${styles.photoFrame} mt-7 max-w-[30rem] md:col-span-5 md:mt-9 lg:mt-0 lg:w-[80%] lg:max-w-none ${index % 2 === 1 ? "lg:ml-auto" : ""}`}
                >
                  <div className={styles.photoZoom}>
                    <Photo
                      name={serviceVisuals[slug].image}
                      locale={locale}
                      sizes="(min-width: 1600px) 480px, (min-width: 1024px) 30vw, (min-width: 768px) 40vw, 92vw"
                      className="aspect-[4/5] rounded-[var(--radius-card)]"
                    />
                  </div>
                </div>

                <div className="mt-8 md:col-span-6 md:col-start-7 md:mt-9 lg:mt-10">
                  <p className={`type-h3 ${styles.short} reveal`}>{service.short}</p>
                  <ul className="mt-8 border-b border-band-line">
                    {service.deliverables.slice(0, 3).map((deliverable) => (
                      <li
                        key={deliverable}
                        className="type-small reveal border-t border-band-line py-3.5 text-band-muted"
                      >
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                  <TextLink href={href} arrow className={`${styles.more} mt-8 text-on-band`}>
                    {copy.more}
                    <span className="sr-only">: {service.name}</span>
                  </TextLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
