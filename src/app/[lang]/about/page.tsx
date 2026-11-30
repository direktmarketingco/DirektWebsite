import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/routes";
import { PageIntro } from "@/components/sections/page-intro";
import { FinalCta } from "@/components/sections/final-cta";
import { AboutPrinciples } from "@/components/pages/about-principles";
import { AboutMarket } from "@/components/pages/about-market";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: paths.about,
    title: dict.meta.pageTitles.about,
    description: dict.about.intro,
  });
}

export default async function AboutPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <>
      <PageIntro locale={locale} title={dict.about.title} sub={dict.about.intro} photo="about" />
      <AboutPrinciples dict={dict} />
      <AboutMarket locale={locale} dict={dict} />
      <FinalCta locale={locale} dict={dict} source="about" />
    </>
  );
}
