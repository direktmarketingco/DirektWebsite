import type { Locale } from "@/i18n/config";

/**
 * Every photograph on the site, by role. Photos are free Unsplash images
 * (Unsplash License), loaded from Unsplash's CDN through the custom loader.
 * They are illustrative: none of them shows Direkt's clients or team.
 */
export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
  credit?: { name: string; url: string };
  /** CSS object-position, for art-directed crops. */
  position?: string;
};

export const imageKeys = [
  "hero",
  "serviceSocial",
  "serviceAds",
  "serviceContent",
  "serviceBranding",
  "serviceWeb",
  "industryFood",
  "industryBeauty",
  "industryRetail",
  "industryRealestate",
  "industryTourism",
  "industryFitness",
  "about",
  "contact",
  "city",
] as const;

export type ImageKey = (typeof imageKeys)[number];

// Temporary placeholders until the curated photos are wired in.
const placeholder = (seed: string, width: number, height: number): SiteImage => ({
  src: `https://picsum.photos/seed/direkt-${seed}/${width}/${height}`,
  width,
  height,
  alt: { en: "", sq: "" },
});

export const images: Record<ImageKey, SiteImage> = {
  hero: placeholder("hero", 1200, 1500),
  serviceSocial: placeholder("social", 1200, 1500),
  serviceAds: placeholder("ads", 1600, 1067),
  serviceContent: placeholder("content", 1600, 1067),
  serviceBranding: placeholder("branding", 1600, 1067),
  serviceWeb: placeholder("web", 1600, 1067),
  industryFood: placeholder("food", 1200, 1500),
  industryBeauty: placeholder("beauty", 1200, 1500),
  industryRetail: placeholder("retail", 1200, 1500),
  industryRealestate: placeholder("realestate", 1200, 1500),
  industryTourism: placeholder("tourism", 1200, 1500),
  industryFitness: placeholder("fitness", 1200, 1500),
  about: placeholder("about", 1600, 1067),
  contact: placeholder("contact", 1200, 1500),
  city: placeholder("city", 1600, 1067),
};

export const industryImage: Record<string, ImageKey> = {
  food: "industryFood",
  beauty: "industryBeauty",
  retail: "industryRetail",
  realestate: "industryRealestate",
  tourism: "industryTourism",
  fitness: "industryFitness",
};
