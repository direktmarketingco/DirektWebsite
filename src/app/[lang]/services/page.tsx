import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/routes";
import { PageIntro } from "@/components/sections/page-intro";
import { FinalCta } from "@/components/sections/final-cta";
import { ServicesIndex } from "@/components/pages/services-index";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: paths.services,
    title: dict.meta.pageTitles.services,
    description: dict.services.pageSub,
  });
}

export default async function ServicesPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <>
      <PageIntro locale={locale} title={dict.services.pageTitle} sub={dict.services.pageSub} />
      <ServicesIndex locale={locale} dict={dict} />
      <FinalCta locale={locale} dict={dict} source="services" />
    </>
  );
}
