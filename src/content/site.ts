/**
 * Business facts in one place.
 *
 * Every value marked TODO(client) is a placeholder. Replace it with the real
 * detail before launch; the README has the full checklist.
 */
export const site = {
  name: "Direkt Marketing",
  shortName: "Direkt",

  // TODO(client): the production domain. Can also be set with NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://direktmarketing.co",

  contact: {
    // TODO(client): real inbox.
    email: "hello@direktmarketing.co",
    // TODO(client): real phone, shown as written.
    phoneDisplay: "+355 69 000 0000",
    phoneHref: "tel:+355690000000",
    // TODO(client): WhatsApp number in international format, digits only.
    whatsapp: "355690000000",
    // TODO(client): Viber number in international format, digits only. Set to null to hide.
    viber: "355690000000" as string | null,
  },

  // TODO(client): company registration number (NIPT in Albania, NUI in Kosovo). null hides it.
  registration: null as string | null,

  // TODO(client): city or address shown in the footer and contact page.
  location: { en: "Tirana, Albania", sq: "Tiranë, Shqipëri" },

  // TODO(client): real social profiles. Remove any you do not use.
  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
    { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],

  /**
   * Monthly package prices in EUR. Leave null to show "price on request".
   * Visible prices usually bring more enquiries, so fill these in when you can.
   * TODO(client): set real prices.
   */
  prices: {
    start: null as number | null,
    growth: null as number | null,
    full: null as number | null,
  },
} as const;

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function viberLink() {
  return site.contact.viber ? `viber://chat?number=%2B${site.contact.viber}` : null;
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}
