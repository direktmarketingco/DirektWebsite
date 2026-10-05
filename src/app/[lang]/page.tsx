import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/home/hero";
import { Channels } from "@/components/home/channels";
import { Manifesto } from "@/components/home/manifesto";
import { ServicesShowcase } from "@/components/home/services-showcase";
import { Market } from "@/components/home/market";
import { Process } from "@/components/home/process";
import { Industries } from "@/components/home/industries";
import { Report } from "@/components/home/report";
import { CheckTeaser } from "@/components/home/check-teaser";
import { PackagesSection } from "@/components/sections/packages-section";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/ui/json-ld";
import { absoluteUrl, site } from "@/content/site";
import { serviceSlugs } from "@/content/services";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    title: dict.meta.siteTitle,
    description: dict.meta.description,
    absoluteTitle: true,
  });
}

export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const props = { locale, dict };

  const organization = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: absoluteUrl(`/${locale}`),
    logo: absoluteUrl("/icon.svg"),
    description: dict.meta.description,
    email: site.contact.email,
    telephone: site.contact.phoneDisplay,
    areaServed: [
      { "@type": "Country", name: "Albania" },
      { "@type": "Country", name: "Kosovo" },
    ],
    availableLanguage: ["sq", "en"],
    knowsAbout: serviceSlugs.map((slug) => dict.services.items[slug].name),
  };

  return (
    <>
      <JsonLd data={organization} />
      <Hero {...props} />
      <Channels {...props} />
      <Manifesto {...props} />
      <ServicesShowcase {...props} />
      <Market {...props} />
      <Process {...props} />
      <Industries {...props} />
      <Report {...props} />
      <CheckTeaser {...props} />
      <PackagesSection {...props} />
      <Faq {...props} />
      <FinalCta {...props} />
    </>
  );
}
