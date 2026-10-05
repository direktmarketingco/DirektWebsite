import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Arrow } from "@/components/ui/arrow";
import { LogoMark } from "@/components/ui/logo";
import { SplitReveal } from "@/components/motion/split-reveal";
import { ReportMotion } from "./report-motion";
import styles from "./report.module.css";

type Props = { locale: Locale; dict: Dictionary };

/**
 * The monthly report, shown as the real thing: a printed one-pager with a
 * visible "example, illustrative numbers" stamp. Everything is server-rendered;
 * the client leaf only tilts the sheet straight on scroll and rolls the numbers.
 */
export function Report({ dict }: Props) {
  const t = dict.home.report;

  return (
    <section aria-labelledby="report-title" className="section-y-sm overflow-x-clip">
      <div className="page-x grid grid-cols-12 gap-x-4 gap-y-14 md:gap-x-6 md:gap-y-20">
        <div className="col-span-12 md:col-span-9 lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:col-span-5 lg:self-start">
          <SplitReveal as="h2" id="report-title" className="type-h2">
            {t.title}
          </SplitReveal>
          <p className="type-lead mt-6 max-w-[34ch] text-muted md:mt-8">{t.body}</p>
        </div>

        <ReportMotion className="col-span-12 md:col-span-10 md:col-start-2 lg:col-span-6 lg:col-start-7">
          <div className={styles.stack}>
            <div aria-hidden="true" data-sheet-under className={styles.under} />

            <article
              data-sheet
              aria-labelledby="report-sheet-title"
              className={`shadow-soft ${styles.sheet}`}
            >
              <header>
                <div className="flex items-start justify-between gap-6">
                  <LogoMark className="mt-1 size-8 shrink-0" />
                  <p className={`type-label ${styles.stamp}`}>{t.sampleLabel}</p>
                </div>

                <div className="mt-8 border-b border-line pb-6 md:mt-10">
                  <div className="flex items-baseline justify-between gap-4 text-[0.875rem]">
                    <p className="text-muted">{t.sheetTitle}</p>
                    <p className="font-[640] tracking-[-0.005em]">{t.month}</p>
                  </div>
                  <h3 id="report-sheet-title" className={`mt-2 ${styles.business}`}>
                    {t.business}
                  </h3>
                </div>
              </header>

              <dl data-kpis className={styles.kpis}>
                {t.kpis.map((kpi) => {
                  const down = /^[−-]/.test(kpi.delta);
                  return (
                    <div key={kpi.label} className={styles.kpi}>
                      <dt className="text-[0.875rem] leading-snug text-muted">{kpi.label}</dt>
                      <dd className={`type-num ${styles.value}`}>
                        <span aria-hidden="true" data-count>
                          {kpi.value}
                        </span>
                        <span className="sr-only">{kpi.value}</span>
                      </dd>
                      <dd
                        className={`type-num mt-2 inline-flex items-center gap-1.5 text-[0.9375rem] font-[640] ${
                          kpi.good ? "text-success" : "text-danger"
                        }`}
                      >
                        <Arrow direction={down ? "down-right" : "up-right"} className="size-[0.68em]" />
                        {kpi.delta}
                      </dd>
                    </div>
                  );
                })}
              </dl>
              <p className="mt-4 text-[0.8125rem] leading-snug text-muted">{t.deltaNote}</p>

              <div className="mt-9 md:mt-10">
                <h4 className="text-[0.9375rem] font-[680] tracking-[-0.005em]">{t.changedTitle}</h4>
                <ul className="mt-2">
                  {t.changed.map((change) => (
                    <li
                      key={change}
                      className="flex gap-3 border-b border-line py-3.5 text-[1rem] leading-snug last:border-b-0"
                    >
                      <Arrow
                        direction="right"
                        className="mt-[0.3em] size-[0.72em] shrink-0 text-accent-ink"
                      />
                      <span className="text-pretty">{change}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.next}>
                <h4 className="text-[0.9375rem] font-[680] tracking-[-0.005em]">{t.nextTitle}</h4>
                <p className={styles.nextText}>{t.next}</p>
              </div>
            </article>
          </div>
        </ReportMotion>
      </div>
    </section>
  );
}
