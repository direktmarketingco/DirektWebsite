import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { whatsappLink } from "@/content/site";
import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import { HeaderShell } from "./header-shell";
import { NavLinks, type NavItem } from "./nav-links";
import { LanguageSwitch } from "./language-switch";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items: NavItem[] = [
    { href: localePath(locale, paths.services), label: dict.nav.services },
    { href: localePath(locale, paths.packages), label: dict.nav.packages },
    { href: localePath(locale, paths.check), label: dict.nav.check },
    { href: localePath(locale, paths.about), label: dict.nav.about },
    { href: localePath(locale, paths.contact), label: dict.nav.contact },
  ];
  const audit = localePath(locale, paths.contact);

  return (
    <>
      <a
        href="#main"
        className="fixed top-2 left-2 z-50 -translate-y-24 rounded-full bg-ink px-5 py-3 font-[600] text-bg transition-transform focus-visible:translate-y-0"
      >
        {dict.nav.skip}
      </a>
      <HeaderShell>
        <div className="page-x flex h-[var(--header-h)] items-center gap-4">
          <Link
            href={localePath(locale)}
            aria-label={dict.nav.home}
            className="mr-auto shrink-0 rounded-md lg:mr-0"
          >
            <Logo label={dict.nav.home} />
          </Link>

          <NavLinks items={items} label={dict.nav.main} className="mx-auto hidden lg:block" />

          <div className="flex items-center gap-3">
            <LanguageSwitch locale={locale} label={dict.nav.language} className="hidden sm:flex" />
            <ButtonLink href={audit} variant="primary" className="hidden md:inline-flex">
              {dict.cta.audit}
            </ButtonLink>
            <MobileMenu
              items={items}
              locale={locale}
              labels={{
                menu: dict.nav.menu,
                close: dict.nav.close,
                language: dict.nav.language,
                nav: dict.nav.main,
              }}
              cta={{ href: audit, label: dict.cta.audit }}
              whatsapp={{ href: whatsappLink(), label: dict.cta.whatsapp }}
            />
          </div>
        </div>
      </HeaderShell>
    </>
  );
}
