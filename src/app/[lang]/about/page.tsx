import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/routes";
import { FinalCta } from "@/components/sections/final-cta";
import { AboutMarket, AboutPrinciples, AboutProfile } from "@/components/pages/about-profile";
import { ServicesIndex } from "@/components/pages/services-index";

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
      <AboutProfile locale={locale} dict={dict} />
      <section aria-labelledby="about-services-title" className="border-t border-line pt-12 md:pt-16">
        <h2 id="about-services-title" className="page-x type-h2 mb-8 md:mb-10">
          {dict.about.servicesTitle}
        </h2>
        <ServicesIndex locale={locale} dict={dict} headingLevel={3} />
      </section>
      <AboutPrinciples dict={dict} />
      <AboutMarket locale={locale} dict={dict} />
      <FinalCta locale={locale} dict={dict} source="about" />
    </>
  );
}
