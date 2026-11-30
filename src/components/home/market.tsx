import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { TextLink } from "@/components/ui/button";

/**
 * Sourced market numbers. Job: answer "is my customer really online?".
 * Built as a typographic list, one number per full-width row (the headline
 * sits above, not beside, to break the split rhythm of nearby sections).
 * The only statistics on the site; each links to its source.
 */
export function Market({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.market;

  return (
    <section aria-labelledby="market-title" className="section-y">
      <div className="page-x">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div className="max-w-[40rem]">
            <h2 id="market-title" className="type-h2">
              {t.title}
            </h2>
            <p className="type-lead mt-4 max-w-[44ch] text-muted">{t.sub}</p>
          </div>
          <TextLink href={localePath(locale, paths.check)}>{dict.cta.check}</TextLink>
        </div>

        <ul className="mt-10 border-b border-ink md:mt-14">
          {t.stats.map((stat) => (
            <li
              key={stat.label}
              className="grid grid-cols-12 items-end gap-x-6 gap-y-3 border-t border-ink py-6 md:py-8"
            >
              <span className="type-num col-span-12 text-[clamp(3.5rem,1.6rem+8vw,9.5rem)] leading-[0.82] font-[830] tracking-[-0.05em] [font-stretch:122%] md:col-span-7">
                {stat.value}
              </span>
              <span className="col-span-12 text-[1.125rem] leading-snug font-[560] md:col-span-5 md:pb-2">
                {stat.label}
                <a
                  href={stat.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 block text-[0.875rem] font-[450] text-muted underline decoration-1 underline-offset-4 hover:text-ink"
                >
                  {stat.source}
                  <span className="sr-only"> ({t.newTab})</span>
                </a>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-[60ch] text-[0.875rem] text-muted">{t.note}</p>
      </div>
    </section>
  );
}
