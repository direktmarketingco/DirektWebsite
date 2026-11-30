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
  "city",
  "studio",
  "mockSocial",
  "mockCarousel",
  "mockAds",
  "mockSeo",
  "mockContent",
  "mockBranding",
  "mockProduct",
  "mockReport",
  "mockWeb",
  "fmtReel",
  "fmtCarousel",
  "fmtAd",
] as const;

export type ImageKey = (typeof imageKeys)[number];

export const images: Record<ImageKey, SiteImage> = {
  city: {
    src: "https://images.unsplash.com/photo-1631028495615-b327baf94119",
    width: 4000,
    height: 2667,
    alt: {
      en: "People walk across Skanderbeg Square in Tirana at sunset, with the National History Museum mosaic in the background.",
      sq: "Njerëz shëtisin në sheshin Skënderbej në Tiranë në perëndim të diellit, me mozaikun e Muzeut Historik Kombëtar në sfond.",
    },
    credit: { name: "Adventure Albania (Dirk Pohlers)", url: "https://unsplash.com/@adventurealbania" },
    position: "50% 65%",
  },
  // No people: an empty photo studio set. Background of the black studio band until its video arrives.
  studio: {
    src: "https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea",
    width: 5472,
    height: 3648,
    alt: {
      en: "An empty photo studio with softboxes and strobe lights set up in front of a dark backdrop.",
      sq: "Një studio fotografike bosh, me softbox dhe drita strobo të vendosura para një sfondi të errët.",
    },
    credit: { name: "Alexander Dummer", url: "https://unsplash.com/@4dgraphic" },
    position: "50% 50%",
  },
  // Direkt-branded mockup, rendered from code (no stock, no people).
  mockSocial: {
    src: "/mockups/mock-social.webp",
    width: 1200,
    height: 1500,
    alt: {
      en: "A phone showing a Direkt Marketing Instagram post: 3 mistakes that cost you customers.",
      sq: "Një telefon me një postim të Direkt Marketing në Instagram: 3 gabime që ju kushtojnë klientë.",
    },
    position: "50% 42%",
  },
  // Direkt-branded mockup, rendered from code (no stock, no people).
  mockCarousel: {
    src: "/mockups/mock-carousel.webp",
    width: 1200,
    height: 1500,
    alt: {
      en: "A phone showing the first slide of a Direkt carousel about the Google business profile.",
      sq: "Një telefon me faqen e parë të një karuseli të Direkt për profilin e biznesit në Google.",
    },
    position: "50% 42%",
  },
  // Direkt-branded mockup, rendered from code (no stock, no people).
  mockAds: {
    src: "/mockups/mock-ads.webp",
    width: 1200,
    height: 1500,
    alt: {
      en: "A phone showing a sponsored Direkt Marketing ad for a free marketing audit with a message button.",
      sq: "Një telefon me një reklamë të sponsorizuar të Direkt Marketing për analizë falas, me butonin për mesazh.",
    },
    position: "50% 42%",
  },
  // Direkt-branded mockup, rendered from code (no stock, no people).
  mockSeo: {
    src: "/mockups/mock-seo.webp",
    width: 1200,
    height: 1500,
    alt: {
      en: "A phone showing the Direkt Marketing business profile on a map with call, directions and website buttons.",
      sq: "Një telefon me profilin e Direkt Marketing në hartë, me butonat për telefonatë, rrugë dhe website.",
    },
    position: "50% 42%",
  },
  // Direkt-branded mockup, rendered from code (no stock, no people).
  mockContent: {
    src: "/mockups/mock-content.webp",
    width: 1200,
    height: 1500,
    alt: {
      en: "A phone video editor with a vertical Direkt video and its timeline.",
      sq: "Një redaktor videosh në telefon me një video vertikale të Direkt dhe vijën e kohës.",
    },
    position: "50% 42%",
  },
  // Direkt-branded mockup, rendered from code (no stock, no people).
  mockBranding: {
    src: "/mockups/mock-branding.webp",
    width: 1200,
    height: 1500,
    alt: {
      en: "Direkt Marketing business cards, front and back, with the brand colours red, deep red and black.",
      sq: "Kartëvizitat e Direkt Marketing, para dhe pas, me ngjyrat e markës: e kuqe, e kuqe e errët dhe e zezë.",
    },
  },
  // Direkt-branded mockup, rendered from code (no stock, no people).
  mockProduct: {
    src: "/mockups/mock-product.webp",
    width: 1200,
    height: 1500,
    alt: {
      en: "A white Direkt Marketing branded box with a red band, next to a business card.",
      sq: "Një kuti e bardhë me logon e Direkt Marketing dhe një shirit të kuq, pranë një kartëvizite.",
    },
  },
  // Direkt-branded mockup, rendered from code (no stock, no people).
  mockReport: {
    src: "/mockups/mock-report.webp",
    width: 1200,
    height: 1500,
    alt: {
      en: "A sample Direkt monthly report with messages, cost per message, calls and bookings, marked as an example.",
      sq: "Një raport mujor shembull i Direkt me mesazhe, kosto për mesazh, telefonata dhe rezervime, i shënuar si shembull.",
    },
  },
  // Direkt-branded mockup, rendered from code (no stock, no people).
  mockWeb: {
    src: "/mockups/mock-web.webp",
    width: 1200,
    height: 1500,
    alt: {
      en: "The Direkt Marketing website on a laptop and a phone.",
      sq: "Website-i i Direkt Marketing në një laptop dhe në një telefon.",
    },
  },
  // Feed post mockup matching its caption; "biznesijuaj" is an illustrative account.
  fmtReel: {
    src: "/mockups/fmt-reel.webp",
    width: 1200,
    height: 1500,
    alt: {
      en: "A Reel on a phone: a perfume bottle with its name, price 39 euro and an order in DM button.",
      sq: "Një Reel në telefon: një shishe parfumi me emrin, çmimin 39 € dhe butonin Porosit në DM.",
    },
    position: "50% 42%",
  },
  // Feed post mockup matching its caption; "biznesijuaj" is an illustrative account.
  fmtCarousel: {
    src: "/mockups/fmt-carousel.webp",
    width: 1200,
    height: 1500,
    alt: {
      en: "A carousel slide on a phone listing what the customer gets, the price and a send message button.",
      sq: "Një faqe karuseli në telefon me çfarë merr klienti, çmimin dhe butonin për mesazh.",
    },
    position: "50% 42%",
  },
  // Feed post mockup matching its caption; "biznesijuaj" is an illustrative account.
  fmtAd: {
    src: "/mockups/fmt-ad.webp",
    width: 1200,
    height: 1500,
    alt: {
      en: "A sponsored post on a phone with a WhatsApp message button, next to notes for the campaign goal and the daily budget.",
      sq: "Një postim i sponsorizuar në telefon me butonin për mesazh në WhatsApp, pranë shënimeve për qëllimin dhe buxhetin ditor.",
    },
    position: "50% 42%",
  },
};
