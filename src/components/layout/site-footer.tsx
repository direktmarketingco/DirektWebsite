import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { serviceSlugs } from "@/content/services";
import { site, viberLink, whatsappLink } from "@/content/site";
import { Logo } from "@/components/ui/logo";

const linkClass = "w-fit text-ink/75 transition-colors duration-200 hover:text-ink";
const titleClass = "type-label text-muted";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  const viber = viberLink();

  return (
    <footer className="border-t border-line">
      <div className="page-x pt-16 pb-8 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Logo className="h-12 w-auto" />
            <p className="type-h3 mt-5 max-w-[22ch]">{dict.footer.tagline}</p>
          </div>

          <nav aria-label={dict.footer.servicesTitle} className="md:col-span-3">
            <h2 className={titleClass}>{dict.footer.servicesTitle}</h2>
            <ul className="mt-4 flex flex-col gap-2">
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
            <h2 className={titleClass}>{dict.footer.companyTitle}</h2>
            <ul className="mt-4 flex flex-col gap-2">
              {[
                { href: paths.services, label: dict.nav.services },
                { href: paths.packages, label: dict.nav.packages },
                { href: paths.check, label: dict.nav.check },
                { href: paths.about, label: dict.nav.about },
                { href: paths.blog, label: dict.nav.blog },
                { href: paths.contact, label: dict.nav.contact },
                { href: paths.privacy, label: dict.footer.privacy },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={localePath(locale, link.href)} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className={titleClass}>{dict.footer.contactTitle}</h2>
            <ul className="mt-4 flex flex-col gap-2">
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
              <li className="text-muted">{site.location[locale]}</li>
            </ul>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2" aria-label={dict.footer.social}>
              {site.socials.map((social) => (
                <li key={social.id}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Closing brand moment: the wordmark across the full width, red full stop. */}
        <p aria-hidden="true" className="mt-16 [container-type:inline-size] select-none md:mt-24">
          <span className="block text-[26cqi] leading-[0.78] font-[850] tracking-[-0.06em] [font-stretch:125%]">
            direkt<span className="text-accent">.</span>
          </span>
        </p>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6 text-[0.875rem] text-muted md:flex-row md:justify-between">
          <p>
            © {year} {site.name}. {dict.footer.rights}
            {site.registration ? (
              <span className="type-num">
                {" "}
                {dict.footer.registration}: {site.registration}
              </span>
            ) : null}
          </p>
          <p>{dict.footer.colophon}</p>
        </div>
      </div>
    </footer>
  );
}
