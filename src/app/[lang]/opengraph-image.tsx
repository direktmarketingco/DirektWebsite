import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export const alt = "Direkt Marketing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadLogo() {
  const svg = await readFile(path.join(process.cwd(), "public/brand/direkt-logo.svg"), "utf8");
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

/** Social preview: the real logo on white, the tagline, and a red bar like the closing band. */
export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(hasLocale(lang) ? lang : defaultLocale);
  // The card uses the default font: ImageResponse cannot read the site's woff2 file.
  const logo = await loadLogo();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          padding: "64px 72px 0",
          color: "#000000",
        }}
      >
        <img src={logo} width={393} height={120} alt="" />
        <div style={{ fontSize: 76, lineHeight: 0.98, fontWeight: 800, letterSpacing: "-0.04em", maxWidth: 1000 }}>
          {dict.meta.ogTagline}
        </div>
        <div style={{ display: "flex", height: 28, margin: "0 -72px", background: "#e4002b" }} />
      </div>
    ),
    size,
  );
}
