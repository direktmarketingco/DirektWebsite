import type { Locale } from "@/i18n/config";
import type { ServiceSlug } from "@/content/services";

export const paths = {
  home: "",
  services: "/services",
  service: (slug: ServiceSlug) => `/services/${slug}`,
  packages: "/packages",
  check: "/health-check",
  blog: "/blog",
  post: (slug: string) => `/blog/${slug}`,
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
} as const;

/** Prefix a path with the locale: localePath("sq", "/about") -> "/sq/about". */
export function localePath(locale: Locale, path = "") {
  return `/${locale}${path}`;
}

/** Swap the locale segment of an existing pathname. */
export function switchLocalePath(pathname: string, locale: Locale) {
  const parts = pathname.split("/");
  parts[1] = locale;
  return parts.join("/") || `/${locale}`;
}
