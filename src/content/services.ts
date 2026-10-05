import type { ImageKey } from "./images";

export const serviceSlugs = [
  "social-media",
  "paid-ads",
  "content-video",
  "branding",
  "websites",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export function isServiceSlug(value: string): value is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(value);
}

/** Visual settings per service. Text lives in the dictionaries. */
export const serviceVisuals: Record<ServiceSlug, { image: ImageKey }> = {
  "social-media": { image: "serviceSocial" },
  "paid-ads": { image: "serviceAds" },
  "content-video": { image: "serviceContent" },
  branding: { image: "serviceBranding" },
  websites: { image: "serviceWeb" },
};

export const packageIds = ["start", "growth", "full"] as const;
export type PackageId = (typeof packageIds)[number];
export const recommendedPackage: PackageId = "growth";
