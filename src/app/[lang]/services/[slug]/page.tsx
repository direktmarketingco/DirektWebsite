import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { isServiceSlug, serviceSlugs } from "@/content/services";
import { absoluteUrl, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { JsonLd } from "@/components/ui/json-ld";
import { ServiceHero } from "@/components/pages/services-hero";
import { ServiceIncluded } from "@/components/pages/services-included";
import { ServiceFit } from "@/components/pages/services-fit";
import { ServicesRail } from "@/components/pages/services-rail";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";

type Props = { params: Promise<{ lang: string; slug: string }> };

/** Only the five known services exist; anything else is a 404. */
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
    title: item.name,
    description: item.short,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  if (!isServiceSlug(slug)) notFound();
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const item = dict.services.items[slug];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: item.name,
          description: item.intro,
          url: absoluteUrl(localePath(locale, paths.service(slug))),
          provider: { "@type": "Organization", name: site.name, url: site.url },
          areaServed: [
            { "@type": "Country", name: "Albania" },
            { "@type": "Country", name: "Kosovo" },
          ],
        }}
      />
      <ServiceHero locale={locale} dict={dict} slug={slug} />
      <ServiceIncluded dict={dict} slug={slug} />
      <ServiceFit dict={dict} slug={slug} />
      <ServicesRail locale={locale} dict={dict} current={slug} />
      <Faq locale={locale} dict={dict} items={dict.faq.slice(0, 4)} />
      <FinalCta locale={locale} dict={dict} source={`service-${slug}`} />
    </>
  );
}
