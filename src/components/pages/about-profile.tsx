import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { serviceSlugs } from "@/content/services";
import { whatsappLink } from "@/content/site";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { LogoMark } from "@/components/ui/logo";
import { VideoSlot } from "@/components/ui/video-slot";

/**
 * About as a profile page (docs/DESIGN.md section 11). Job: answer "who are
 * you, and why should I trust you?" with the agency's own principles, never
 * invented followers, clients or awards.
 */
export function AboutProfile({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.about;
  const facts = [
    { value: String(serviceSlugs.length), label: t.facts.services },
    { value: "2", label: t.facts.languages },
    { value: "2", label: t.facts.countries },
  ];

  return (
    <header className="page-x pt-10 pb-12 md:pt-16 md:pb-16">
      <div className="grid grid-cols-12 items-center gap-x-6 gap-y-8">
        <div className="col-span-12 flex items-center gap-5 md:col-span-4 md:justify-center">
          <span className="flex size-28 shrink-0 items-center justify-center rounded-full border-[3px] border-accent p-1.5 md:size-44">
            <span className="flex size-full items-center justify-center rounded-full border border-line bg-bg">
              <LogoMark className="size-[58%]" />
            </span>
          </span>
          <ul className="flex gap-6 md:hidden">
            {facts.map((fact) => (
              <li key={fact.label} className="flex flex-col">
                <span className="type-num text-[1.5rem] leading-none font-[800] [font-stretch:115%]">{fact.value}</span>
                <span className="mt-1 text-[0.8125rem] text-muted">{fact.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 md:col-span-8">
          <p className="text-[1.0625rem] font-[650]">Direkt Marketing</p>
          <h1 className="type-h1 mt-2">{t.title}</h1>
          <ul className="mt-6 hidden gap-10 md:flex">
            {facts.map((fact) => (
              <li key={fact.label} className="flex items-baseline gap-2">
                <span className="type-num text-[1.75rem] leading-none font-[800] [font-stretch:115%]">{fact.value}</span>
                <span className="text-[0.9375rem] text-muted">{fact.label}</span>
              </li>
            ))}
          </ul>
          <p className="type-lead mt-6 max-w-[52ch]">{t.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href={localePath(locale, paths.contact)} className="max-sm:w-full">
              {dict.cta.audit}
            </ButtonLink>
            <TextLink href={whatsappLink()}>{dict.cta.whatsapp}</TextLink>
          </div>
        </div>
      </div>
    </header>
  );
}

/**
 * Principles as story highlights: four grey rings that jump to the full text,
 * then the principles as a hairline list. Job: show how the agency works.
 */
export function AboutPrinciples({ dict }: { dict: Dictionary }) {
  const t = dict.about;

  return (
    <section aria-labelledby="principles-title" className="section-y-sm border-t border-line">
      <div className="page-x">
        <h2 id="principles-title" className="type-h2">
          {t.principlesTitle}
        </h2>

        <ul className="rail mt-8 flex gap-6 overflow-x-auto pb-2 md:gap-10" aria-hidden="true">
          {t.principles.map((p, i) => (
            <li key={p.title} className="shrink-0">
              <a href={`#principle-${i}`} tabIndex={-1} className="flex w-[92px] flex-col items-center gap-2 md:w-[120px]">
                <span className="flex size-[80px] items-center justify-center rounded-full border-[3px] border-line p-[3px] md:size-[104px]">
                  <span className="flex size-full items-center justify-center rounded-full bg-surface-2 text-[1.5rem] font-[820] [font-stretch:120%] md:text-[2rem]">
                    {p.title.charAt(0)}
                  </span>
                </span>
                <span className="text-center text-[0.8125rem] leading-tight font-[620]">{p.title}</span>
              </a>
            </li>
          ))}
        </ul>

        <ul className="mt-10 grid border-b border-line md:grid-cols-2 md:gap-x-10">
          {t.principles.map((p, i) => (
            <li key={p.title} id={`principle-${i}`} className="scroll-mt-24 border-t border-line py-6">
              <h3 className="type-h3">{p.title}</h3>
              <p className="mt-2 max-w-[46ch] text-[1.0625rem] leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Where the agency works. Job: the local signal for people (and search engines). */
export function AboutMarket({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.about;

  return (
    <section aria-labelledby="market-about-title" className="section-y-sm">
      <div className="page-x grid grid-cols-12 items-end gap-x-6 gap-y-8">
        <div className="col-span-12 lg:col-span-6">
          <h2 id="market-about-title" className="type-h2">
            {t.marketTitle}
          </h2>
          <p className="type-statement mt-6">{t.marketBody}</p>
        </div>
        <div className="col-span-12 lg:col-span-6">
          <VideoSlot
            name="aboutCity"
            locale={locale}
            tone="dark"
            controls={{ pause: dict.home.studio.pause, play: dict.home.studio.play }}
            className="aspect-[4/3] rounded-[var(--radius-md)]"
          />
        </div>
      </div>
    </section>
  );
}
