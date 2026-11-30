import type { ImageKey } from "./images";
import type { VideoKey } from "./videos";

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
 * Visual settings per service: each has its own Direkt-branded mockup
 * (public/mockups, rendered from code). Text lives in the dictionaries.
 */
export const serviceVisuals: Record<ServiceSlug, { image: ImageKey; video: VideoKey }> = {
  "digital-marketing": { image: "mockReport", video: "svcDigitalMarketing" },
  "social-media": { image: "mockSocial", video: "svcSocialMedia" },
  "paid-ads": { image: "mockAds", video: "svcPaidAds" },
  "product-marketing": { image: "mockProduct", video: "svcProductMarketing" },
  "content-video": { image: "mockContent", video: "svcContentVideo" },
  "web-design": { image: "mockWeb", video: "svcWebDesign" },
  branding: { image: "mockBranding", video: "svcBranding" },
  seo: { image: "mockSeo", video: "svcSeo" },
}

export const packageIds = ["start", "growth", "full"] as const;
export type PackageId = (typeof packageIds)[number];
export const recommendedPackage: PackageId = "growth";
