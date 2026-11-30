import type { Metadata } from "next";
import { defaultLocale, locales, localeTags, type Locale } from "@/i18n/config";
import { site } from "@/content/site";

type PageMetaInput = {
  locale: Locale;
  /** Path after the locale, e.g. "/services". Empty for the homepage. */
  path?: string;
  title: string;
  description: string;
  /** Use the title as is, without the "| Direkt Marketing" suffix. */
  absoluteTitle?: boolean;
};

/** Canonical URL, hreflang alternates and Open Graph for one localized page. */
export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  absoluteTitle = false,
}: PageMetaInput): Metadata {
  const languages: Record<string, string> = {};
  for (const code of locales) languages[localeTags[code].html] = `/${code}${path}`;
  // x-default points at the Albanian page, the main language.
  languages["x-default"] = `/${defaultLocale}${path}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: `/${locale}${path}`, languages },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: `/${locale}${path}`,
      locale: localeTags[locale].og,
      alternateLocale: locales.filter((code) => code !== locale).map((code) => localeTags[code].og),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
