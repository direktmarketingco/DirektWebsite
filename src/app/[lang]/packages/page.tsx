import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { SplitReveal } from "@/components/motion/split-reveal";
import { ButtonLink } from "@/components/ui/button";
import { PageIntro } from "@/components/sections/page-intro";
import { PackagesTable } from "@/components/sections/packages-table";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: paths.packages,
    title: dict.meta.pageTitles.packages,
    description: dict.packages.pageSub,
  });
}

/** Split off the first sentence so a statement can set it apart. */
function splitFirstSentence(text: string): [string, string] {
  const end = text.indexOf(". ");
  return end === -1 ? [text, ""] : [text.slice(0, end + 1), text.slice(end + 2)];
}

export default async function PackagesPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.packages;
  const [budgetLead, budgetRest] = splitFirstSentence(t.adBudget);

  return (
    <>
      <PageIntro locale={locale} title={t.pageTitle} sub={t.pageSub} />

      <div className="page-x">
        <PackagesTable locale={locale} dict={dict} headingLevel={2} note={false} />
      </div>

      {/* Ad budget: said once, at statement scale. */}
      <div className="page-x section-y-sm">
        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6">
          <SplitReveal
            as="p"
            className="type-statement col-span-12 md:col-span-11 lg:col-span-9 lg:col-start-4 xl:col-span-8 xl:col-start-5"
          >
            {budgetLead}
            {budgetRest ? <span className="text-muted"> {budgetRest}</span> : null}
          </SplitReveal>
        </div>
      </div>

      <section aria-labelledby="custom-title" className="page-x">
        <div className="grid grid-cols-12 gap-x-4 gap-y-10 rounded-[var(--radius-card)] bg-surface-2 px-6 py-12 md:gap-x-6 md:px-10 md:py-16 lg:px-16 lg:py-20">
          <SplitReveal
            as="h2"
            id="custom-title"
            className="type-h2 col-span-12 md:col-span-10 lg:col-span-6"
          >
            {t.customTitle}
          </SplitReveal>
          <div className="col-span-12 md:col-span-9 lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="type-lead max-w-[44ch] text-muted">{t.customBody}</p>
            <ButtonLink href={localePath(locale, paths.contact)} size="lg" className="mt-8 md:mt-10">
              {dict.cta.quote}
            </ButtonLink>
          </div>
        </div>
      </section>

      <Faq locale={locale} dict={dict} items={dict.faq.slice(0, 5)} />
      <FinalCta locale={locale} dict={dict} source="packages" />
    </>
  );
}
