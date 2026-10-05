import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { serviceSlugs } from "@/content/services";
import { site, viberLink, whatsappLink } from "@/content/site";
import { LogoMark } from "@/components/ui/logo";
import { LanguageSwitch } from "./language-switch";

const linkClass =
  "w-fit text-on-band/80 transition-colors duration-300 hover:text-on-band focus-visible:text-on-band";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  const viber = viberLink();

  return (
    <footer className="frame mb-[var(--frame-gap)] bg-band text-on-band">
      <div className="page-x pt-20 pb-8 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <LogoMark className="size-12" />
            <p className="type-h3 mt-6 max-w-[22ch] text-on-band">{dict.footer.tagline}</p>
          </div>

          <nav aria-label={dict.footer.servicesTitle} className="md:col-span-3">
            <h2 className="type-label text-band-muted">{dict.footer.servicesTitle}</h2>
            <ul className="mt-5 flex flex-col gap-2.5">
              {serviceSlugs.map((slug) => (
                <li key={slug}>
                  <Link href={localePath(locale, paths.service(slug))} className={linkClass}>
                    {dict.services.items[slug].name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={dict.footer.companyTitle} className="md:col-span-2">
            <h2 className="type-label text-band-muted">{dict.footer.companyTitle}</h2>
            <ul className="mt-5 flex flex-col gap-2.5">
              <li>
                <Link href={localePath(locale, paths.about)} className={linkClass}>
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, paths.packages)} className={linkClass}>
                  {dict.nav.packages}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, paths.check)} className={linkClass}>
                  {dict.nav.check}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, paths.contact)} className={linkClass}>
                  {dict.nav.contact}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, paths.privacy)} className={linkClass}>
                  {dict.footer.privacy}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h2 className="type-label text-band-muted">{dict.footer.contactTitle}</h2>
            <ul className="mt-5 flex flex-col gap-2.5">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {dict.contact.whatsapp}
                </a>
              </li>
              {viber ? (
                <li>
                  <a href={viber} className={linkClass}>
                    {dict.contact.viber}
                  </a>
                </li>
              ) : null}
              <li>
                <a href={`mailto:${site.contact.email}`} className={`${linkClass} break-all`}>
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a href={site.contact.phoneHref} className={`${linkClass} type-num`}>
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li className="text-band-muted">{site.location[locale]}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-band-line pt-6">
          <span className="sr-only">{dict.footer.social}</span>
          {site.socials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {social.label}
            </a>
          ))}
        </div>

        {/* Signature: the wordmark set to the full width of the frame. */}
        <p
          aria-hidden="true"
          className="mt-14 [container-type:inline-size] select-none md:mt-20"
        >
          <span className="block text-center text-[25.5cqi] leading-[0.78] font-[820] tracking-[-0.06em] text-on-band [font-stretch:125%]">
            direkt
          </span>
        </p>

        <div className="mt-8 flex flex-col gap-4 text-[0.875rem] text-band-muted md:flex-row md:items-center md:justify-between">
          <p>
            <span className="mr-4">{dict.footer.colophon}</span>
            © {year} {site.name}. {dict.footer.rights}
            {site.registration ? (
              <span className="type-num">
                {" "}
                {dict.footer.registration}: {site.registration}
              </span>
            ) : null}
          </p>
          <LanguageSwitch
            locale={locale}
            label={dict.nav.language}
            className="w-fit border-band-line [&_a[aria-current]]:bg-on-band [&_a[aria-current]]:text-band [&_a]:text-on-band/70"
          />
        </div>
      </div>
    </footer>
  );
}
