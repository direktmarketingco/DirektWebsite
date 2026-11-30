import type { Metadata } from "next";
import { localeTags } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { absoluteUrl, site } from "@/content/site";
import { JsonLd } from "@/components/ui/json-ld";
import { ContactSplit } from "@/components/contact/contact-split";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: paths.contact,
    title: dict.meta.pageTitles.contact,
    description: dict.contact.sub,
  });
}

export default async function ContactPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: dict.nav.contact,
          url: absoluteUrl(localePath(locale, paths.contact)),
          inLanguage: localeTags[locale].html,
          mainEntity: {
            "@type": "Organization",
            name: site.name,
            url: site.url,
            email: site.contact.email,
            telephone: site.contact.phoneDisplay,
          },
        }}
      />
      <ContactSplit locale={locale} dict={dict} />
    </>
  );
}
