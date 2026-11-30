import { ImageResponse } from "next/og";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export const alt = "Direkt Marketing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Fetch a static Mona Sans instance for the OG card; fall back to the default font. */
async function loadFont(text: string) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@125,800&text=${encodeURIComponent(text)}`,
    ).then((response) => response.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((response) => response.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(hasLocale(lang) ? lang : defaultLocale);
  const tagline = dict.meta.ogTagline;
  const font = await loadFont(`${tagline}direkt`);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f7f5f2",
          padding: 28,
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#d41a1f",
            borderRadius: 36,
            padding: "56px 64px",
            color: "#fbfaf8",
            fontFamily: font ? "Mona Sans" : undefined,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="56" height="56" viewBox="0 0 32 32">
              <rect width="32" height="32" rx="9" fill="#fbfaf8" />
              <path d="M11.3 9.25h11.5v11.5h-3.2v-6.1l-8.1 8.1-2.3-2.3 8.1-8.1h-6z" fill="#d41a1f" />
            </svg>
            <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.04em" }}>direkt</div>
          </div>
          <div
            style={{
              fontSize: 92,
              lineHeight: 0.92,
              fontWeight: 800,
              letterSpacing: "-0.045em",
              maxWidth: 980,
            }}
          >
            {tagline}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Mona Sans", data: font, weight: 800, style: "normal" }] : undefined,
    },
  );
}
