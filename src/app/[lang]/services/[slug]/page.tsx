import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { localeTags } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { isServiceSlug, serviceSlugs } from "@/content/services";
import { absoluteUrl, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { JsonLd } from "@/components/ui/json-ld";
import {
  OtherServices,
  ServiceFit,
  ServiceHero,
  ServiceIncluded,
} from "@/components/pages/service-detail";
import { Process } from "@/components/home/process";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";

type Props = { params: Promise<{ lang: string; slug: string }> };

/** Only the known services exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isServiceSlug(slug)) return {};
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const item = dict.services.items[slug];
  return pageMetadata({
    locale,
    path: paths.service(slug),
    title: item.seoTitle,
    description: item.seoDescription,
  });
}

/**
 * Service page, fixed order (docs/DESIGN.md section 11): the client's problem and
 * the name, what's included, fit and outcome, how it works, the service's own
 * FAQ, the other services, then the closing DM band.
 */
export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  if (!isServiceSlug(slug)) notFound();
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const item = dict.services.items[slug];
  const url = absoluteUrl(localePath(locale, paths.service(slug)));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: item.name,
          serviceType: item.name,
          description: item.seoDescription,
          url,
          inLanguage: localeTags[locale].html,
          provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
          areaServed: [
            { "@type": "Country", name: "Albania" },
            { "@type": "Country", name: "Kosovo" },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: dict.nav.homeTab, item: absoluteUrl(localePath(locale)) },
            {
              "@type": "ListItem",
              position: 2,
              name: dict.nav.services,
              item: absoluteUrl(localePath(locale, paths.services)),
            },
            { "@type": "ListItem", position: 3, name: item.name, item: url },
          ],
        }}
      />
      <ServiceHero locale={locale} dict={dict} slug={slug} />
      <ServiceIncluded dict={dict} slug={slug} />
      <ServiceFit dict={dict} slug={slug} />
      <Process locale={locale} dict={dict} />
      <Faq locale={locale} dict={dict} items={item.faq} title={dict.services.faqTitle} />
      <OtherServices locale={locale} dict={dict} slug={slug} />
      <FinalCta locale={locale} dict={dict} source={`service-${slug}`} />
    </>
  );
}
