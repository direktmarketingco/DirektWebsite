import { localeTags, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { whatsappLink } from "@/content/site";
import { SplitReveal } from "@/components/motion/split-reveal";
import { TextLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import styles from "./faq.module.css";

type FaqProps = {
  locale: Locale;
  dict: Dictionary;
  /** Defaults to every question in dict.faq. */
  items?: Dictionary["faq"];
  /** Defaults to dict.home.faq.title. */
  title?: string;
};

/**
 * Questions as a hairline list of native disclosures, with the title held in
 * a sticky column on desktop. Works without JavaScript.
 */
export function Faq({ locale, dict, items, title }: FaqProps) {
  const list = items ?? dict.faq;
  const heading = title ?? dict.home.faq.title;

  return (
    <section aria-labelledby="faq-title" className="section-y-sm">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: localeTags[locale].html,
          mainEntity: list.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />

      <div className="page-x grid grid-cols-12 gap-x-4 md:gap-x-6">
        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
            <SplitReveal as="h2" id="faq-title" className="type-h2 max-w-[11ch]">
              {heading}
            </SplitReveal>
            <p className="mt-8 md:mt-10">
              <TextLink href={whatsappLink()} arrow className="text-lg">
                {dict.cta.whatsapp}
              </TextLink>
            </p>
          </div>
        </div>

        <div className="col-span-12 mt-12 border-t border-line md:mt-16 lg:col-span-7 lg:col-start-6 lg:mt-0">
          {list.map((item) => (
            <details key={item.q} className={`faq ${styles.item}`}>
              <summary className={`type-h3 ${styles.summary}`}>
                <span className={styles.question}>{item.q}</span>
                <span aria-hidden="true" className={styles.plus}>
                  <span className={styles.bar} />
                  <span className={styles.bar} />
                </span>
              </summary>
              <div className={styles.answer}>
                <p className="type-lead max-w-[60ch] text-muted">{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
