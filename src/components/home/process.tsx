import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";

/**
 * How we work, as a chat thread. Job: answer "what happens after I write?".
 * A real sequence, so the bubbles carry time labels (Day 1, Week 1, Every month).
 */
export function Process({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.process;

  return (
    <section aria-labelledby="process-title" className="section-y border-t border-line">
      <div className="page-x grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <h2 id="process-title" className="type-h2">
            {t.title}
          </h2>
          <div className="mt-8">
            <ButtonLink href={localePath(locale, paths.contact)}>{dict.cta.audit}</ButtonLink>
          </div>
        </div>

        <ol className="col-span-12 flex flex-col gap-4 lg:col-span-7 lg:col-start-6">
          <li className="max-w-[26rem] self-end rounded-[var(--radius-md)] rounded-br-[6px] bg-surface-2 px-5 py-3.5 text-[1.0625rem]">
            {t.opener}
          </li>
          {t.steps.map((step, i) => (
            <li key={step.title} className="flex max-w-[36rem] flex-col gap-1.5">
              <span className="pl-1 text-[0.8125rem] font-[620] text-muted">{t.when[i]}</span>
              <div className="rounded-[var(--radius-md)] rounded-bl-[6px] border border-line px-5 py-4">
                <h3 className="text-[1.375rem] leading-tight font-[720] tracking-[-0.02em] [font-stretch:108%]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[1rem] leading-relaxed">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
