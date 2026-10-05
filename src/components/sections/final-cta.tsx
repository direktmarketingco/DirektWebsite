import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { site, viberLink, whatsappLink } from "@/content/site";
import { SplitReveal } from "@/components/motion/split-reveal";
import { ArrowSwap } from "@/components/ui/arrow";
import { LeadForm } from "@/components/forms/lead-form";
import { FinalCtaFrame } from "./final-cta-frame";
import styles from "./final-cta.module.css";

type ContactRow = {
  id: string;
  label: string;
  href: string;
  detail?: string;
  external?: boolean;
};

/**
 * The orange frame that closes every page, bookending the hero: a poster
 * title, direct lines (WhatsApp, Viber when set, email) and the free audit
 * form on a paper panel.
 */
export function FinalCta({
  locale,
  dict,
  source = "home",
}: {
  locale: Locale;
  dict: Dictionary;
  /** Sent with the lead so you know which page it came from. Default "home". */
  source?: string;
}) {
  const t = dict.home.final;
  const whatsapp = whatsappLink();
  const viber = viberLink();

  const rows: ContactRow[] = [
    { id: "whatsapp", label: dict.contact.whatsapp, href: whatsapp, external: true },
    ...(viber ? [{ id: "viber", label: dict.contact.viber, href: viber }] : []),
    {
      id: "email",
      label: dict.contact.email,
      href: `mailto:${site.contact.email}`,
      detail: site.contact.email,
    },
  ];

  return (
    <FinalCtaFrame
      labelledBy="final-cta-title"
      className="frame mb-[var(--frame-gap)] bg-accent text-on-accent"
    >
      <div className={`page-x section-y ${styles.inner}`}>
        <SplitReveal as="h2" id="final-cta-title" className={styles.title}>
          {t.title}
        </SplitReveal>

        <div className="mt-12 grid grid-cols-12 gap-x-4 gap-y-14 md:gap-x-6 md:gap-y-16 lg:mt-20">
          <div className="col-span-12 lg:col-span-5">
            <p className="type-lead max-w-[40ch]">{t.sub}</p>

            <div className="mt-12 lg:mt-16">
              <h3 className="text-[0.9375rem] font-[640]">{dict.contact.directTitle}</h3>
              <ul className="mt-4 border-b border-on-accent/25">
                {rows.map((row) => (
                  <li key={row.id} className="border-t border-on-accent/25">
                    <a
                      href={row.href}
                      {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`group ${styles.row}`}
                    >
                      <span className={styles.label}>{row.label}</span>
                      <span className="flex min-w-0 items-center gap-4">
                        {row.detail ? <span className={styles.detail}>{row.detail}</span> : null}
                        <span className={styles.arrow}>
                          <ArrowSwap className="size-[0.8em]" />
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 lg:self-end xl:col-span-6 xl:col-start-7">
            <div className="rounded-[var(--radius-card)] bg-bg p-6 text-ink sm:p-9 lg:p-11 xl:p-12">
              <LeadForm
                copy={dict.form}
                locale={locale}
                source={source}
                privacyHref={localePath(locale, paths.privacy)}
                whatsappHref={whatsapp}
                whatsappLabel={dict.cta.whatsapp}
                tone="paper"
              />
            </div>
          </div>
        </div>
      </div>
    </FinalCtaFrame>
  );
}
