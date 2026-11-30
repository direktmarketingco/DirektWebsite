import { siFacebook, siInstagram, siTiktok, type SimpleIcon } from "simple-icons";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { TextLink } from "@/components/ui/button";

/** Platform per statistic, in dictionary order. */
const icons: SimpleIcon[] = [siInstagram, siTiktok, siFacebook];

/**
 * "Your customers are already on their phones", shown literally: the sourced
 * DataReportal figures arrive as notifications on a phone's lock screen.
 * Job: answer "is my customer really online?". Each figure links to its source.
 */
export function Market({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.market;

  return (
    <section aria-labelledby="market-title" className="section-y overflow-hidden">
      <div className="page-x grid grid-cols-12 items-center gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-5">
          <h2 id="market-title" className="type-h2">
            {t.title}
          </h2>
          <p className="type-lead mt-4 max-w-[40ch] text-muted">{t.sub}</p>
          <div className="mt-6">
            <TextLink href={localePath(locale, paths.check)}>{dict.cta.check}</TextLink>
          </div>
          <ul className="mt-10 hidden flex-col gap-2 text-[0.875rem] text-muted lg:flex">
            {t.stats.map((stat) => (
              <li key={stat.label}>
                <a href={stat.href} target="_blank" rel="noopener noreferrer" className="underline decoration-1 underline-offset-4 hover:text-ink">
                  {stat.source}
                  <span className="sr-only"> ({t.newTab})</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 hidden max-w-[48ch] text-[0.8125rem] text-muted lg:block">{t.note}</p>
        </div>

        {/* The phone. */}
        <div className="col-span-12 flex justify-center lg:col-span-6 lg:col-start-7">
          <div className="relative w-full max-w-[400px]">
            <div aria-hidden="true" className="absolute -inset-x-16 top-1/4 -bottom-10 rounded-full bg-accent/15 blur-3xl" />
            <div className="relative rounded-[52px] bg-[#141416] p-3 shadow-float">
              <div className="relative overflow-hidden rounded-[42px] bg-[radial-gradient(120%_80%_at_30%_0%,#ff2a4d_0%,#e4002b_35%,#7a0018_100%)] px-4 pt-14 pb-8 text-on-accent">
                <span aria-hidden="true" className="absolute top-3 left-1/2 h-7 w-24 -translate-x-1/2 rounded-full bg-[#141416]" />
                <p aria-hidden="true" className="text-center text-[0.9375rem] font-[600] opacity-90">
                  {t.lockTitle}
                </p>
                <p aria-hidden="true" className="type-num text-center text-[5rem] leading-none font-[700] tracking-[-0.03em] [font-stretch:110%]">
                  9:41
                </p>

                <ul className="mt-8 flex flex-col gap-3">
                  {t.stats.map((stat, i) => (
                    <li key={stat.label} className="reveal">
                      <a
                        href={stat.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-[22px] bg-white/90 p-4 text-ink shadow-[0_10px_30px_-12px_rgba(60,0,10,.5)] backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <span className="flex items-center gap-2.5 text-[0.8125rem] text-muted">
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-[8px] bg-ink text-bg">
                            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
                              <path d={icons[i]?.path} fill="currentColor" />
                            </svg>
                          </span>
                          <span className="font-[620] text-ink">{stat.app}</span>
                          <span className="ml-auto">DataReportal</span>
                        </span>
                        <span className="type-num mt-2 block text-[2.5rem] leading-none font-[830] tracking-[-0.04em] [font-stretch:120%]">
                          {stat.value}
                        </span>
                        <span className="mt-1.5 block text-[0.9375rem] leading-snug">{stat.label}</span>
                        <span className="sr-only">
                          {stat.source} ({t.newTab})
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-6 text-center text-[0.8125rem] text-muted lg:hidden">{t.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
