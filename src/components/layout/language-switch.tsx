"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, localeLabels, locales, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/lib/routes";

type Props = { locale: Locale; label: string; className?: string; tone?: "default" | "large" };

function remember(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitch({ locale, label, className = "", tone = "default" }: Props) {
  const pathname = usePathname() || `/${locale}`;
  const large = tone === "large";
  return (
    <div
      role="group"
      aria-label={label}
      className={`items-center rounded-full border border-line p-1 ${large ? "inline-flex" : "flex"} ${className}`}
    >
      {locales.map((code) => {
        const active = code === locale;
        return (
          <Link
            key={code}
            href={switchLocalePath(pathname, code)}
            hrefLang={code}
            lang={code}
            aria-current={active ? "true" : undefined}
            title={localeLabels[code].name}
            onClick={() => remember(code)}
            className={`rounded-full font-[640] tracking-[0.04em] transition-colors ${
              large ? "px-5 py-2.5 text-base" : "px-3 py-1.5 text-[0.8rem]"
            } ${active ? "bg-ink text-bg" : "text-ink/65 hover:text-ink"}`}
          >
            {localeLabels[code].short}
          </Link>
        );
      })}
    </div>
  );
}
