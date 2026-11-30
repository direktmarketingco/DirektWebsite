import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { site, viberLink, whatsappLink } from "@/content/site";
import { LeadForm } from "@/components/forms/lead-form";
import { Avatar } from "@/components/ui/logo";

/**
 * The red band that closes every page: the free audit form as a direct
 * message, plus the direct lines. The one red band per page.
 */
export function FinalCta({
  locale,
  dict,
  source = "home",
}: {
  locale: Locale;
  dict: Dictionary;
  /** Sent with the lead so you know which page it came from. Default "home". */
  source?: string;
}) {
  const t = dict.home.final;
  const whatsapp = whatsappLink();
  const viber = viberLink();

  const lines = [
    { id: "whatsapp", label: dict.contact.whatsapp, href: whatsapp, external: true },
    ...(viber ? [{ id: "viber", label: dict.contact.viber, href: viber, external: false }] : []),
    { id: "email", label: dict.contact.email, href: `mailto:${site.contact.email}`, external: false },
  ];

  return (
    <section
      aria-labelledby="final-cta-title"
      className="frame my-[var(--frame-gap)] bg-accent text-on-accent"
    >
      <div className="page-x section-y grid grid-cols-12 items-center gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-6">
          <h2
            id="final-cta-title"
            className="text-[clamp(2.75rem,1.5rem+4.6vw,5.5rem)] leading-[0.95] font-[820] tracking-[-0.045em] [font-stretch:120%] text-balance"
          >
            {t.title}
          </h2>
          <p className="type-lead mt-6 max-w-[40ch]">{t.sub}</p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {lines.map((line) => (
              <li key={line.id}>
                <a
                  href={line.href}
                  {...(line.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="font-[640] underline decoration-1 underline-offset-[5px] hover:decoration-2"
                >
                  {line.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <div className="rounded-[var(--radius-md)] bg-bg p-5 text-ink shadow-float sm:p-7">
            <p className="flex items-center gap-2.5 border-b border-line pb-4 text-[0.875rem]">
              <Avatar className="size-9" />
              <strong className="font-[650]">{t.chatName}</strong>
              <span className="text-muted">{t.chatStatus}</span>
            </p>
            <p className="mt-4 mb-6 max-w-[92%] rounded-[var(--radius-md)] rounded-bl-[6px] bg-surface-2 px-4 py-3 text-[1rem] leading-snug">
              {t.greeting}
            </p>
            <LeadForm
              copy={dict.form}
              locale={locale}
              source={source}
              privacyHref={localePath(locale, paths.privacy)}
              whatsappHref={whatsapp}
              whatsappLabel={dict.cta.whatsapp}
              tone="paper"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
