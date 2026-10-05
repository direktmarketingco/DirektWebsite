import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { site, whatsappLink } from "@/content/site";
import { SplitReveal } from "@/components/motion/split-reveal";
import { Photo } from "@/components/ui/photo";
import { LeadForm } from "@/components/forms/lead-form";
import { NextSteps } from "./next-steps";
import { DirectLines } from "./direct-lines";
import styles from "./contact.module.css";

/**
 * The contact page as one asymmetric split. Desktop: seven columns of reading
 * on the left (promise, next steps, direct lines, hours and place), the form
 * panel on the right in five columns, sticky while the left side scrolls.
 * Mobile: the form comes straight after the promise.
 */
export function ContactSplit({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.contact;

  return (
    <section
      aria-labelledby="contact-title"
      className={`page-x pt-12 pb-24 md:pt-20 md:pb-32 lg:pt-28 lg:pb-40 ${styles.root}`}
    >
      <div className="grid grid-cols-12 gap-x-4 md:gap-x-6">
        <div className="col-span-12 lg:col-span-7 lg:row-start-1">
          <SplitReveal as="h1" id="contact-title" className="type-h1 max-w-[12ch]">
            {t.title}
          </SplitReveal>
          <p className="type-lead mt-8 max-w-[40ch] text-muted md:mt-10">{t.sub}</p>
        </div>

        <div className="col-span-12 mt-12 md:mt-16 lg:col-span-5 lg:col-start-8 lg:row-span-4 lg:row-start-1 lg:mt-0">
          <div className="rounded-[var(--radius-card)] bg-surface p-6 shadow-soft sm:p-8 md:p-10 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] xl:p-12">
            <h2 className="sr-only">{dict.cta.audit}</h2>
            <LeadForm
              copy={dict.form}
              locale={locale}
              source="contact"
              privacyHref={localePath(locale, paths.privacy)}
              whatsappHref={whatsappLink()}
              whatsappLabel={dict.cta.whatsapp}
              tone="paper"
            />
            <p className="type-small mt-10 border-t border-line pt-6 text-muted">{dict.cta.reassurance}</p>
          </div>
        </div>

        <NextSteps dict={dict} className="col-span-12 mt-20 md:mt-28 lg:col-span-6 lg:row-start-2 lg:mt-28" />

        <DirectLines dict={dict} className="col-span-12 mt-20 md:mt-28 lg:col-span-6 lg:row-start-3 lg:mt-28" />

        <div className="col-span-12 mt-16 grid grid-cols-subgrid md:mt-20 lg:col-span-6 lg:row-start-4 lg:mt-24">
          <Photo
            name="contact"
            locale={locale}
            sizes="(min-width: 1600px) 360px, (min-width: 1024px) 23vw, (min-width: 768px) 33vw, 40vw"
            className="col-span-5 aspect-[4/5] rounded-[var(--radius-card)] md:col-span-4 lg:col-span-3"
          />
          <dl className="col-span-7 flex flex-col justify-end gap-8 md:col-span-7 md:col-start-6 lg:col-span-3 lg:col-start-auto">
            <div className="border-t border-line pt-4">
              <dt className="type-small text-muted">{t.hoursTitle}</dt>
              <dd className={`mt-2 ${styles.factValue}`}>{t.hours}</dd>
            </div>
            <div className="border-t border-line pt-4">
              <dt className="type-small text-muted">{t.locationTitle}</dt>
              <dd className={`mt-2 ${styles.factValue}`}>{site.location[locale]}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
