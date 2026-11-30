import type { ImageKey } from "./images";

export const serviceSlugs = [
  "digital-marketing",
  "social-media",
  "paid-ads",
  "product-marketing",
  "content-video",
  "web-design",
  "branding",
  "seo",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export function isServiceSlug(value: string): value is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(value);
}

/**
 * Visual settings per service. Text lives in the dictionaries.
 * TODO(client): the three newer services reuse existing photos until their own
 * product-only photos or videos are chosen.
 */
export const serviceVisuals: Record<ServiceSlug, { image: ImageKey }> = {
  "digital-marketing": { image: "serviceAds" },
  "social-media": { image: "serviceSocial" },
  "paid-ads": { image: "serviceAds" },
  "product-marketing": { image: "hero" },
  "content-video": { image: "serviceContent" },
  "web-design": { image: "serviceWeb" },
  branding: { image: "serviceBranding" },
  seo: { image: "serviceWeb" },
};

export const packageIds = ["start", "growth", "full"] as const;
export type PackageId = (typeof packageIds)[number];
export const recommendedPackage: PackageId = "growth";
