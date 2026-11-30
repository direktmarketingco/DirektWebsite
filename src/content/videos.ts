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
] as const;

export type VideoKey = (typeof videoKeys)[number];

export const videos: Record<VideoKey, SiteVideo> = {
  // TODO(client): the Direkt logo animation (16:9 and 9:16).
  heroLogo: {
    mp4: null,
    description: { sq: "Animacioni i logos Direkt.", en: "The Direkt logo animation." },
    brief: "Client's logo animation, 16:9 + 9:16 export, 6-8 s, loopable.",
  },
  heroUnboxing: {
    mp4: null,
    description: {
      sq: "Një kuti e hapur me materiale marketingu, e filmuar nga afër nën dritën e studios.",
      en: "An open box of marketing material, filmed close up under studio light.",
    },
    brief: "No people. Slow push-in on an opened shipping box with printed material inside, studio light.",
    fallback: "stillBox",
  },
  heroCamera: {
    mp4: null,
    description: {
      sq: "Një kamerë mbi trekëmbësh filmon një produkt mbi tavolinë.",
      en: "A camera on a tripod films a product on a table.",
    },
    brief: "No people. Camera on a tripod recording a product on a table, viewfinder visible, shallow depth of field.",
    fallback: "stillCameras",
  },
  formatReel: {
    mp4: null,
    description: {
      sq: "Një telefon në stabilizues filmon një produkt.",
      en: "A phone on a gimbal films a product.",
    },
    brief: "No people. Phone on a gimbal or small tripod recording a product, vertical 4:5 crop.",
    fallback: "stillSet",
  },
  formatCarousel: {
    mp4: null,
    description: {
      sq: "Fletëpalosje dhe kartëvizita të printuara në dritë natyrale.",
      en: "Printed flyers and business cards in natural light.",
    },
    brief: "No people. Printed flyers, business cards and brochures on a table, slow pan, natural light.",
    fallback: "stillCards",
  },
  formatAd: {
    mp4: null,
    description: {
      sq: "Një dritë ring ndizet në një studio bosh.",
      en: "A ring light switches on in an empty studio.",
    },
    brief: "No people. Ring light or softbox switching on in an empty studio, 4:5 crop.",
    fallback: "stillProduct",
  },
  studio: {
    mp4: null,
    description: {
      sq: "Kamera dhe drita studioje përgatiten për të filmuar produkte.",
      en: "A camera and studio lights set up to film products.",
    },
    brief: "No people. Wide, slow dolly past a camera, softboxes and products on a set. 16:9, 8-10 s.",
    fallback: "studio",
  },
};
