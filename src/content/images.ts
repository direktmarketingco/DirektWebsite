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
  "studio",
  "stillCameras",
  "stillBox",
  "stillSet",
  "stillCards",
  "stillProduct",
] as const;

export type ImageKey = (typeof imageKeys)[number];

export const images: Record<ImageKey, SiteImage> = {
  hero: {
    src: "https://images.unsplash.com/photo-1764013003044-6b52d85995f4",
    width: 4480,
    height: 6720,
    alt: {
      en: "A person in a striped top photographs a small candle on a wooden table with a smartphone, with a camera on a tripod and a lamp nearby.",
      sq: "Një person me bluzë me vija fotografon me celular një qiri të vogël mbi një tavolinë druri, me një aparat fotografik mbi trekëmbësh dhe një llambë pranë.",
    },
    credit: { name: "Ben Iwara", url: "https://unsplash.com/@1hundredimages" },
    position: "55% 55%",
  },
  serviceSocial: {
    src: "https://images.unsplash.com/photo-1790877740821-1d62bcd3fd6d",
    width: 3840,
    height: 5760,
    alt: {
      en: "A hand holds up a smartphone to photograph rows of egg tarts in a bakery display case.",
      sq: "Një dorë ngre celularin për të fotografuar radhët e ëmbëlsirave me krem në vitrinën e një pastiçerie.",
    },
    credit: { name: "Abigail Ybarra", url: "https://unsplash.com/@creativecoast" },
    position: "60% 40%",
  },
  serviceAds: {
    src: "https://images.unsplash.com/photo-1745847768367-893e989d3a98",
    width: 6000,
    height: 4000,
    alt: {
      en: "A person holding a green mug reviews pie and bar charts on a laptop screen.",
      sq: "Një person me një filxhan të gjelbër në dorë shqyrton grafikë rrethorë dhe grafikë me shtylla në ekranin e laptopit.",
    },
    credit: { name: "dlxmedia.hu", url: "https://unsplash.com/@dlxmedia" },
    position: "55% 50%",
  },
  serviceContent: {
    src: "https://images.unsplash.com/photo-1769693315423-7096f8b7ab24",
    width: 7008,
    height: 4672,
    alt: {
      en: "Behind the scenes of a small video shoot: a man with a camera rig films another man in a home kitchen.",
      sq: "Prapaskenat e një xhirimi të vogël video: një burrë me kamerë filmon një burrë tjetër në një kuzhinë shtëpie.",
    },
    credit: { name: "Gabriel Weyand", url: "https://unsplash.com/@werealproduction" },
    position: "45% 40%",
  },
  serviceBranding: {
    src: "https://images.unsplash.com/photo-1646617747553-7d7ba714d80d",
    width: 5568,
    height: 3712,
    alt: {
      en: "Hands leaf through a fan of color swatches over a large sketchbook on a wooden table.",
      sq: "Duar që shfletojnë mostra ngjyrash mbi një bllok të madh skicash, në një tavolinë druri.",
    },
    credit: { name: "Kelly Sikkema", url: "https://unsplash.com/@kellysikkema" },
    position: "45% 50%",
  },
  serviceWeb: {
    src: "https://images.unsplash.com/photo-1600132806608-231446b2e7af",
    width: 4048,
    height: 3036,
    alt: {
      en: "A hand-drawn website wireframe in a notebook, with an orange pen lying beside it.",
      sq: "Skicë e vizatuar me dorë e strukturës së një faqeje interneti në një fletore, me një stilolaps portokalli pranë saj.",
    },
    credit: { name: "Compagnons", url: "https://unsplash.com/@sigmund" },
    position: "50% 50%",
  },
  industryFood: {
    src: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c",
    width: 3417,
    height: 5260,
    alt: {
      en: "A chef in an apron plates a dish under copper heat lamps in a restaurant kitchen.",
      sq: "Një kuzhinier me përparëse përgatit një pjatë nën llambat e bakrit në kuzhinën e një restoranti.",
    },
    credit: { name: "Louis Hansel", url: "https://unsplash.com/@louishansel" },
    position: "50% 35%",
  },
  industryBeauty: {
    src: "https://images.unsplash.com/photo-1675034741473-afed58a142e8",
    width: 4000,
    height: 6000,
    alt: {
      en: "A hairstylist styles a client's long dark hair in a bright salon.",
      sq: "Një parukiere rregullon flokët e gjatë të errët të një klienteje në një sallon të ndritshëm.",
    },
    credit: { name: "Vinicius \"amnx\" Amano", url: "https://unsplash.com/@viniciusamano" },
    position: "45% 35%",
  },
  industryRetail: {
    src: "https://images.unsplash.com/photo-1773146916231-e6aeae932080",
    width: 4581,
    height: 6872,
    alt: {
      en: "A woman in white workwear works at the counter of a small shop, with kraft paper bags hanging on a wooden rack behind her.",
      sq: "Një grua me veshje pune të bardhë punon në banakun e një dyqani të vogël, me çanta letre të varura në një raft druri pas saj.",
    },
    credit: { name: "Filipp Romanovski", url: "https://unsplash.com/@filipp_roman_photography" },
    position: "40% 55%",
  },
  industryRealestate: {
    src: "https://images.unsplash.com/photo-1585128792020-803d29415281",
    width: 3443,
    height: 5165,
    alt: {
      en: "A bright, minimalist living room with herringbone parquet, a wooden sideboard, an armchair and sunlight on white walls.",
      sq: "Një dhomë ndenjeje e ndritshme dhe minimaliste me parket me model kurriz peshku, një bufe druri, një kolltuk dhe rreze dielli mbi muret e bardha.",
    },
    credit: { name: "Julia", url: "https://unsplash.com/@beazy" },
    position: "50% 60%",
  },
  industryTourism: {
    src: "https://images.unsplash.com/photo-1729427648011-d9b425fb6eb9",
    width: 2982,
    height: 5302,
    alt: {
      en: "View from a balcony in Dhërmi, Albania, over the village church, tiled roofs and mountains in golden afternoon light.",
      sq: "Pamje nga një ballkon në Dhërmi, Shqipëri, mbi kishën e fshatit, çatitë me tjegulla dhe malet në dritën e artë të pasdites.",
    },
    credit: { name: "Nicolas MEUNIER", url: "https://unsplash.com/@_chocolatpistache" },
    position: "50% 50%",
  },
  industryFitness: {
    src: "https://images.unsplash.com/photo-1754257320382-95b43e9f797c",
    width: 4391,
    height: 6586,
    alt: {
      en: "A woman in an orange top exercises on a wooden reformer in a small pilates studio with green walls.",
      sq: "Një grua me bluzë portokalli stërvitet në një reformer prej druri në një studio të vogël pilatesi me mure të gjelbra.",
    },
    credit: { name: "Ahmet Kurt", url: "https://unsplash.com/@ahmetkurt" },
    position: "50% 55%",
  },
  about: {
    src: "https://images.unsplash.com/photo-1620325867502-221cfb5faa5f",
    width: 4860,
    height: 3291,
    alt: {
      en: "Seen from above, hands write on and arrange colored sticky notes on a large sheet of paper on a wooden table during a planning session.",
      sq: "Pamje nga lart: duar që shkruajnë dhe rregullojnë shënime ngjitëse me ngjyra mbi një fletë të madhe letre, në një tavolinë druri gjatë një takimi planifikimi.",
    },
    credit: { name: "Brands&People", url: "https://unsplash.com/@brandsandpeople" },
    position: "50% 50%",
  },
  contact: {
    src: "https://images.unsplash.com/photo-1510972527921-ce03766a1cf1",
    width: 4480,
    height: 6720,
    alt: {
      en: "Hands around a café table holding cappuccinos with latte art, a soda and a slice of cake during a relaxed meeting.",
      sq: "Duar rreth një tavoline kafeneje me kapuçino të zbukuruar në shkumë, një pije të gaztë dhe një copë ëmbëlsirë, gjatë një takimi të qetë.",
    },
    credit: { name: "Nathan Dumlao", url: "https://unsplash.com/@nate_dumlao" },
    position: "50% 45%",
  },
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
  // No people. Stand-in still until its video arrives. Source: https://unsplash.com/photos/two-canon-cameras-on-tripods-9ZMVjbaYO4o (Unsplash License)
  stillCameras: {
    src: "https://images.unsplash.com/photo-1792228170657-6fe42ba0a52f",
    width: 4000,
    height: 5000,
    alt: {
      en: "Two cameras on tripods against a plain grey wall.",
      sq: "Dy aparate fotografike mbi trekëmbësha përpara një muri gri.",
    },
  },
  // No people. Stand-in still until its video arrives. Source: https://unsplash.com/photos/neonbrand-box-VwAOjP-m3bA (Unsplash License)
  stillBox: {
    src: "https://images.unsplash.com/photo-1495846111602-a16f6a1ede09",
    width: 4000,
    height: 5000,
    alt: {
      en: "A branded box ready to be opened.",
      sq: "Një kuti me markë, gati për t'u hapur.",
    },
  },
  // No people. Stand-in still until its video arrives. Source: https://unsplash.com/photos/studio-setup-with-lights-camera-and-table-kqLeFAf9npk (Unsplash License)
  stillSet: {
    src: "https://images.unsplash.com/photo-1765372860684-69f0e2524694",
    width: 4000,
    height: 5000,
    alt: {
      en: "A product photo set with studio lights, a camera and a table.",
      sq: "Një set fotografimi produktesh me drita studioje, aparat dhe tavolinë.",
    },
  },
  // No people. Stand-in still until its video arrives. Source: https://unsplash.com/photos/two-blank-business-cards-sitting-on-top-of-each-other-XdlhXRH_UJw (Unsplash License)
  stillCards: {
    src: "https://images.unsplash.com/photo-1623305463957-df17547327cb",
    width: 4000,
    height: 5000,
    alt: {
      en: "Two business cards stacked on top of each other.",
      sq: "Dy kartëvizita të vendosura njëra mbi tjetrën.",
    },
  },
  // No people. Stand-in still until its video arrives. Source: https://unsplash.com/photos/product-bottle-on-driftwood-under-studio-lights-NBVJijwnnV4 (Unsplash License)
  stillProduct: {
    src: "https://images.unsplash.com/photo-1763970586854-62e14f07ae35",
    width: 4000,
    height: 5000,
    alt: {
      en: "A product bottle on driftwood under studio lights.",
      sq: "Një shishe produkti mbi një copë druri nën dritat e studios.",
    },
  },
};

export const industryImage: Record<string, ImageKey> = {
  food: "industryFood",
  beauty: "industryBeauty",
  retail: "industryRetail",
  realestate: "industryRealestate",
  tourism: "industryTourism",
  fitness: "industryFitness",
};
