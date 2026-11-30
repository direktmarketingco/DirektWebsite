import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { site, viberLink, whatsappLink } from "@/content/site";
import { LeadForm } from "@/components/forms/lead-form";
import { Avatar } from "@/components/ui/logo";

/**
 * Contact as a message inbox (docs/DESIGN.md section 11). Job: start the
 * conversation in whichever channel the visitor already uses.
 * Desktop: channel list left, the open thread with the audit form right.
 * Phone: the thread first, then the other channels.
 */
export function ContactSplit({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.contact;
  const f = dict.home.final;
  const viber = viberLink();

  const channels = [
    { id: "whatsapp", label: t.whatsapp, detail: site.contact.phoneDisplay, href: whatsappLink(), external: true },
    ...(viber ? [{ id: "viber", label: t.viber, detail: site.contact.phoneDisplay, href: viber, external: false }] : []),
    { id: "email", label: t.email, detail: site.contact.email, href: `mailto:${site.contact.email}`, external: false },
    { id: "phone", label: t.phone, detail: site.contact.phoneDisplay, href: site.contact.phoneHref, external: false },
  ];

  return (
    <>
      <header className="page-x pt-10 pb-8 md:pt-16 md:pb-12">
        <h1 className="type-h1 max-w-[14ch]">{t.title}</h1>
        <p className="type-lead mt-5 max-w-[48ch] text-muted">{t.sub}</p>
      </header>

      <section aria-label={dict.cta.audit} className="page-x">
        <div className="grid overflow-hidden rounded-[var(--radius-lg)] border border-line lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Thread with the form. First on phones. */}
          <div className="order-1 flex flex-col bg-bg lg:order-2 lg:border-l lg:border-line">
            <p className="flex items-center gap-3 border-b border-line px-5 py-4 text-[0.9375rem] md:px-8">
              <Avatar ring className="size-10" />
              <span className="flex flex-col leading-tight">
                <strong className="font-[680]">{f.chatName}</strong>
                <span className="text-[0.8125rem] text-muted">{f.chatStatus}</span>
              </span>
            </p>
            <div className="flex flex-1 flex-col gap-6 px-5 py-6 md:px-8 md:py-8">
              <p className="max-w-[34rem] rounded-[var(--radius-md)] rounded-bl-[6px] bg-surface-2 px-4 py-3 text-[1.0625rem] leading-snug">
                {f.greeting}
              </p>
              <div className="max-w-[38rem]">
                <LeadForm
                  copy={dict.form}
                  locale={locale}
                  source="contact"
                  privacyHref={localePath(locale, paths.privacy)}
                  whatsappHref={whatsappLink()}
                  whatsappLabel={dict.cta.whatsapp}
                  tone="paper"
                />
              </div>
            </div>
          </div>

          {/* Other channels, like a conversation list. */}
          <div className="order-2 border-t border-line bg-surface-2/60 lg:order-1 lg:border-t-0">
            <h2 className="px-5 pt-5 pb-2 text-[0.9375rem] font-[680] md:px-8 md:pt-6">{t.directTitle}</h2>
            <ul>
              {channels.map((c) => (
                <li key={c.id}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-4 px-5 py-4 transition-colors duration-200 hover:bg-bg md:px-8"
                  >
                    <span
                      aria-hidden="true"
                      className="flex size-12 shrink-0 items-center justify-center rounded-full bg-bg text-[1.125rem] font-[800] text-accent-ink [font-stretch:115%]"
                    >
                      {c.label.charAt(0)}
                    </span>
                    <span className="flex min-w-0 flex-col leading-tight">
                      <span className="text-[1.0625rem] font-[660]">{c.label}</span>
                      <span className="type-num truncate text-[0.875rem] text-muted">{c.detail}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <dl className="mt-2 grid gap-4 border-t border-line px-5 py-6 text-[0.9375rem] md:px-8">
              <div>
                <dt className="text-muted">{t.hoursTitle}</dt>
                <dd className="mt-0.5 font-[600]">{t.hours}</dd>
              </div>
              <div>
                <dt className="text-muted">{t.locationTitle}</dt>
                <dd className="mt-0.5 font-[600]">{site.location[locale]}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="next-title" className="section-y-sm">
        <div className="page-x grid grid-cols-12 gap-x-6 gap-y-8">
          <h2 id="next-title" className="type-h2 col-span-12 lg:col-span-4">
            {t.nextTitle}
          </h2>
          <ol className="col-span-12 flex flex-col gap-4 lg:col-span-7 lg:col-start-6">
            {t.next.map((step, i) => (
              <li key={step} className="flex max-w-[36rem] flex-col gap-1.5">
                <span className="type-num pl-1 text-[0.8125rem] font-[620] text-muted">{i + 1}</span>
                <p className="rounded-[var(--radius-md)] rounded-bl-[6px] border border-line px-5 py-4 text-[1.0625rem] leading-snug">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
