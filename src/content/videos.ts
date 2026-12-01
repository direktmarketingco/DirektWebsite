import type { Locale } from "@/i18n/config";
import type { ImageKey } from "./images";

/**
 * Every video on the site, by role (docs/DESIGN.md section 10).
 *
 * Rules: no people in stock footage (product, tools and spaces only), real camera
 * footage only, muted, 6-10 s loops, MP4 (H.264) + WebM (VP9), each file under 3 MB,
 * with a poster image. Put the files in /public/videos and fill in the paths.
 * Record where each clip came from and its licence.
 *
 * A slot with no `mp4` renders a neutral placeholder (its brief is shown in
 * development only), so pages keep their layout until the files arrive.
 */
export type SiteVideo = {
  mp4: string | null;
  webm?: string | null;
  poster?: string | null;
  /** Portrait crop for phones (9:16). Falls back to the main files. */
  mobile?: { mp4: string; webm?: string; poster?: string } | null;
  /** What the clip shows. Used as the accessible description. */
  description: Record<Locale, string>;
  /** Shot brief for whoever picks the clip. Shown in development placeholders. */
  brief: string;
  source?: { url: string; licence: string } | null;
  /** A still photo (no people) shown until the video file exists. */
  fallback?: ImageKey;
};

export const videoKeys = [
  "heroLogo",
  "heroUnboxing",
  "heroCamera",
  "formatReel",
  "formatCarousel",
  "formatAd",
  "studio",
  "svcDigitalMarketing",
  "svcSocialMedia",
  "svcPaidAds",
  "svcProductMarketing",
  "svcContentVideo",
  "svcWebDesign",
  "svcBranding",
  "svcSeo",
  "aboutCity",
  "checkGrowth",
] as const;

export type VideoKey = (typeof videoKeys)[number];

export const videos: Record<VideoKey, SiteVideo> = {
  // The client's logo reveal (5 s, 1920x1080, light grey background #f9f9f9).
  heroLogo: {
    mp4: "/videos/direkt-logo-reveal.mp4",
    poster: "/videos/direkt-logo-reveal.jpg",
    description: { sq: "Animacioni i logos Direkt Marketing.", en: "The Direkt Marketing logo animation." },
    brief: "Client's logo reveal. Plays once per story segment and holds on the full logo.",
    source: { url: "client", licence: "Owned by Direkt Marketing" },
  },
  heroUnboxing: {
    mp4: "/videos/hero-box.mp4",
    poster: "/videos/hero-box.jpg",
    source: { url: "scripts/mockups/anim.py", licence: "Direkt-branded animation, rendered from code" },
    description: {
      sq: "Një kuti e hapur me materiale marketingu, e filmuar nga afër nën dritën e studios.",
      en: "An open box of marketing material, filmed close up under studio light.",
    },
    brief: "No people. Slow push-in on an opened shipping box with printed material inside, studio light.",
  },
  heroCamera: {
    mp4: "/videos/hero-phones.mp4",
    poster: "/videos/hero-phones.jpg",
    source: { url: "scripts/mockups/anim.py", licence: "Direkt-branded animation, rendered from code" },
    description: {
      sq: "Një kamerë mbi trekëmbësh filmon një produkt mbi tavolinë.",
      en: "A camera on a tripod films a product on a table.",
    },
    brief: "No people. Camera on a tripod recording a product on a table, viewfinder visible, shallow depth of field.",
  },
  formatReel: {
    mp4: null,
    description: {
      sq: "Një telefon në stabilizues filmon një produkt.",
      en: "A phone on a gimbal films a product.",
    },
    brief: "No people. Phone on a gimbal or small tripod recording a product, vertical 4:5 crop.",
    fallback: "fmtReel",
  },
  formatCarousel: {
    mp4: null,
    description: {
      sq: "Fletëpalosje dhe kartëvizita të printuara në dritë natyrale.",
      en: "Printed flyers and business cards in natural light.",
    },
    brief: "No people. Printed flyers, business cards and brochures on a table, slow pan, natural light.",
    fallback: "fmtCarousel",
  },
  formatAd: {
    mp4: null,
    description: {
      sq: "Një dritë ring ndizet në një studio bosh.",
      en: "A ring light switches on in an empty studio.",
    },
    brief: "No people. Ring light or softbox switching on in an empty studio, 4:5 crop.",
    fallback: "fmtAd",
  },
  // Stock: Mixkit "Close shot on a DSLR camera" (no people), forward + reversed for a seamless 12 s loop.
  studio: {
    mp4: "/videos/studio-camera.mp4",
    poster: "/videos/studio-camera.jpg",
    description: {
      sq: "Një kamerë profesionale e filmuar nga afër në dritën e studios.",
      en: "A professional camera filmed close up in studio light.",
    },
    brief: "No people. Camera or studio set, slow movement. 16:9, 8-12 s.",
    source: {
      url: "https://mixkit.co/free-stock-video/close-shot-on-a-dslr-camera-44076/",
      licence: "Mixkit Free License",
    },
  },
  // Service page header (digital-marketing). Until the clip exists, its mockup shows.
  // Stock: Mixkit "Colorful marketing data HUD graph animation" (no people).
  svcDigitalMarketing: {
    mp4: "/videos/svc-digital-marketing.mp4",
    poster: "/videos/svc-digital-marketing.jpg",
    source: { url: "https://mixkit.co/free-stock-video/colorful-marketing-data-hud-graph-animation-5437/", licence: "Mixkit Free License" },
    description: { sq: "Një panel analitike në ekran.", en: "An analytics dashboard on a screen." },
    brief: "Analytics dashboard on a monitor, slow push-in, no people.",
  },
  // Service page header (social-media). Until the clip exists, its mockup shows.
  // Stock: Mixkit "Black phone on laptop" (no people).
  svcSocialMedia: {
    mp4: "/videos/svc-social-media.mp4",
    poster: "/videos/svc-social-media.jpg",
    source: { url: "https://mixkit.co/free-stock-video/black-phone-on-laptop-247/", licence: "Mixkit Free License" },
    description: { sq: "Një telefon mbi tavolinë që merr njoftime.", en: "A phone on a desk receiving notifications." },
    brief: "Phone on a stand scrolling a social feed by itself (screen recording composited) or a phone lighting up with notifications on a desk. No hands.",
  },
  // Service page header (paid-ads). Until the clip exists, its mockup shows.
  svcPaidAds: {
    mp4: null,
    description: { sq: "Një laptop me panelin e reklamave.", en: "A laptop showing an ads dashboard." },
    brief: "Laptop on a desk with an ads dashboard and rising chart, slow slide. No people.",
    fallback: "mockAds",
  },
  // Service page header (product-marketing). Until the clip exists, its mockup shows.
  svcProductMarketing: {
    mp4: null,
    description: { sq: "Një produkt që rrotullohet nën dritat e studios.", en: "A product turning under studio lights." },
    brief: "A product rotating on a turntable in a light box, studio light. No hands.",
    fallback: "mockProduct",
  },
  // Service page header (content-video). Until the clip exists, its mockup shows.
  // Stock: Mixkit "Lens focus of a DSLR camera" (no people).
  svcContentVideo: {
    mp4: "/videos/svc-content-video.mp4",
    poster: "/videos/svc-content-video.jpg",
    source: { url: "https://mixkit.co/free-stock-video/lens-focus-of-a-dslr-camera-2378/", licence: "Mixkit Free License" },
    description: { sq: "Një kamerë mbi trekëmbësh që regjistron.", en: "A camera on a tripod recording." },
    brief: "Close-up of a camera lens focusing / DSLR on a tripod recording. No people.",
  },
  // Service page header (web-design). Until the clip exists, its mockup shows.
  svcWebDesign: {
    mp4: null,
    description: { sq: "Një website në laptop dhe telefon.", en: "A website on a laptop and a phone." },
    brief: "A website scrolling on a laptop and a phone side by side on a desk. No hands.",
    fallback: "mockWeb",
  },
  // Service page header (branding). Until the clip exists, its mockup shows.
  svcBranding: {
    mp4: null,
    description: { sq: "Kartëvizita që printohen.", en: "Business cards being printed." },
    brief: "Printing press or business cards coming off a printer; paper and colour swatches. No people.",
    fallback: "mockBranding",
  },
  // Service page header (seo). Until the clip exists, its mockup shows.
  svcSeo: {
    mp4: null,
    description: { sq: "Një hartë me një shenjë vendndodhjeje në ekran.", en: "A map with a location pin on a screen." },
    brief: "A phone or screen showing a map with a location pin dropping. No hands.",
    fallback: "mockSeo",
  },
  // Stock: Mixkit "Tour high above a city at dusk" (no people), forward + reversed loop.
  aboutCity: {
    mp4: "/videos/about-city.mp4",
    poster: "/videos/about-city.jpg",
    description: { sq: "Një qytet i parë nga lart në muzg.", en: "A city seen from above at dusk." },
    brief: "Aerial city at dusk, no people.",
    source: { url: "https://mixkit.co/free-stock-video/tour-high-above-a-city-at-dusk-41375/", licence: "Mixkit Free License" },
  },
  // Stock: Mixkit "HUD style animated data graph growth trend visualization" (no people).
  checkGrowth: {
    mp4: "/videos/check-growth.mp4",
    poster: "/videos/check-growth.jpg",
    description: { sq: "Grafikë të dhënash që rriten në një ekran.", en: "Data graphs growing on a screen." },
    brief: "Data or graph animation, no people.",
    source: {
      url: "https://mixkit.co/free-stock-video/hud-style-animated-data-graph-growth-trend-visualization-5396/",
      licence: "Mixkit Free License",
    },
  },
};
