import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, defaultLocale, hasLocale, type Locale } from "@/i18n/config";

/** Albanian-speaking countries where we default to Albanian. */
const SQ_COUNTRIES = new Set(["AL", "XK", "MK", "ME"]);

/**
 * Pick a locale for a request that has none in its path:
 * 1. an explicit choice saved in the cookie,
 * 2. Albanian anywhere in Accept-Language (people rarely add it unless they read it),
 * 3. the visitor's country, when the host provides it (Vercel does),
 * 4. English.
 */
function pickLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && hasLocale(saved)) return saved;

  const accept = request.headers.get("accept-language")?.toLowerCase() ?? "";
  const languages = accept
    .split(",")
    .map((part) => part.split(";")[0]?.trim())
    .filter(Boolean);
  if (languages.some((tag) => tag === "sq" || tag.startsWith("sq-"))) return "sq";

  const country = request.headers.get("x-vercel-ip-country")?.toUpperCase();
  if (country && SQ_COUNTRIES.has(country)) return "sq";

  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (hasLocale(first)) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, metadata routes and any path with a file extension.
  matcher: ["/((?!_next|api|sitemap.xml|robots.txt|manifest.webmanifest|.*\\..*).*)"],
};
