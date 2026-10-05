import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { animate } from "motion/react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { whatsappLink } from "@/content/site";
import { format } from "@/lib/format";
import { Arrow, ArrowSwap } from "@/components/ui/arrow";
import { LeadForm } from "@/components/forms/lead-form";
import {
  areaScores,
  bandOf,
  expoOut,
  qualifyKeys,
  scoreOf,
  timeToReach,
  topFixes,
  type AreaGroup,
  type CheckCopy,
  type QuizState,
} from "./quiz-model";
import styles from "./check.module.css";

/** Count-up length and the pause that lets the screen settle first (ms). */
const COUNT_MS = 1600;
const COUNT_DELAY = 280;
const marks = [0, 50, 80, 100];

type Props = {
  copy: CheckCopy;
  form: Dictionary["form"];
  locale: Locale;
  groups: AreaGroup[];
  state: QuizState;
  interacted: boolean;
  reduce: boolean;
  privacyHref: string;
  whatsappLabel: string;
  onRetake: () => void;
};

export function ResultView({
  copy,
  form,
  locale,
  groups,
  state,
  interacted,
  reduce,
  privacyHref,
  whatsappLabel,
  onRetake,
}: Props) {
  const uid = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const [arrived] = useState(interacted);
  const counting = arrived && !reduce;

  const t = copy.result;
  const score = scoreOf(state.answers);
  const band = t.bands[bandOf(score)];
  const areas = areaScores(groups, state.answers);
  const fixes = topFixes(state.answers, copy.questions, 5);
  const whatsappHref = whatsappLink(format(t.whatsappText, { score }));

  const context = JSON.stringify({
    score,
    areas: Object.fromEntries(areas.map((area) => [area.key, `${area.score}/${area.max}`])),
    answers: Object.fromEntries(state.answers.map((answer, index) => [`q${index + 1}`, answer ?? "skipped"])),
    qualify: Object.fromEntries(
      qualifyKeys.map((key) => {
        const option = state.qualify[key];
        return [key, option === null ? null : copy.qualify[key].options[option]];
      }),
    ),
  });

  useEffect(() => {
    if (arrived) headingRef.current?.focus({ preventScroll: true });
  }, [arrived]);

  // The number rolls up once, on arrival. Written straight to the node: no re-renders per frame.
  useEffect(() => {
    const node = numberRef.current;
    if (!counting || !node) return;
    const controls = animate(0, score, {
      duration: COUNT_MS / 1000,
      delay: COUNT_DELAY / 1000,
      ease: expoOut,
      onUpdate: (value) => {
        node.textContent = String(Math.round(value));
      },
    });
    return () => controls.stop();
  }, [counting, score]);

  return (
    <div className={styles.result}>
      <div className="grid grid-cols-12 gap-x-4 gap-y-10 border-t border-line pt-8 md:gap-x-6 md:pt-10">
        <div className="col-span-12 lg:col-span-7">
          <h2
            ref={headingRef}
            tabIndex={-1}
            data-step-heading=""
            className="type-h3 outline-none"
          >
            {t.title}
          </h2>
          <p className={styles.score}>
            <span
              ref={numberRef}
              aria-hidden="true"
              className={styles.scoreValue}
              style={{ minWidth: `${String(score).length}ch` }}
            >
              {counting ? 0 : score}
            </span>
            <span aria-hidden="true" className={styles.scoreOutOf}>
              {t.outOf}
            </span>
            <span className="sr-only">
              {score} {t.outOf}
            </span>
          </p>
        </div>

        <div className="col-span-12 md:col-span-9 lg:col-span-4 lg:col-start-9 lg:self-end">
          <h3 className="type-h3">{band.title}</h3>
          <p className="type-lead mt-4 max-w-[38ch] text-muted">{band.body}</p>
        </div>

        <div aria-hidden="true" className={`col-span-12 mt-4 md:mt-8 ${styles.ruler} ${counting ? styles.rulerAnimate : ""}`}>
          <div className={styles.ticks}>
            {Array.from({ length: 101 }, (_, value) => {
              const on = score > 0 && value <= score;
              return (
                <span
                  key={value}
                  className={styles.tick}
                  data-major={value % 10 === 0 || undefined}
                  data-mark={marks.includes(value) || undefined}
                  data-on={on || undefined}
                  data-needle={(score > 0 && value === score) || undefined}
                  style={
                    on && counting
                      ? ({
                          "--delay": `${Math.round(COUNT_DELAY + timeToReach(value, score) * COUNT_MS)}ms`,
                        } as CSSProperties)
                      : undefined
                  }
                />
              );
            })}
          </div>
          <div className={styles.scale}>
            {marks.map((mark) => (
              <span key={mark} className={styles.scaleNum} style={{ left: `${mark}%` }}>
                {mark}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section
        aria-labelledby={`${uid}-areas`}
        className="mt-16 grid grid-cols-12 gap-x-4 border-t border-line pt-6 md:mt-24 md:gap-x-6 md:pt-8"
      >
        <h3 id={`${uid}-areas`} className="type-h3 col-span-12 lg:col-span-3">
          {t.areasTitle}
        </h3>
        <dl className="col-span-12 mt-6 grid sm:grid-cols-3 lg:col-span-9 lg:mt-0">
          {areas.map((area) => (
            <div
              key={area.key}
              className="flex items-end justify-between gap-6 border-t border-line py-5 first:border-t-0 first:pt-0 sm:block sm:border-t-0 sm:border-l sm:py-0 sm:pl-6 sm:first:border-l-0 sm:first:pl-0 lg:pl-8"
            >
              <dt className="type-small text-muted">{copy.areas[area.key]}</dt>
              <dd className="flex items-baseline gap-1.5 sm:mt-4">
                <span aria-hidden="true" className={styles.areaValue}>
                  {area.score}
                </span>
                <span aria-hidden="true" className="type-num text-[1.0625rem] text-muted">
                  /{area.max}
                </span>
                <span className="sr-only">{format(t.areaScore, { score: area.score, max: area.max })}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-16 grid grid-cols-12 gap-x-4 gap-y-14 md:mt-24 md:gap-x-6">
        <section aria-labelledby={`${uid}-fixes`} className="col-span-12 lg:col-span-6">
          <h3 id={`${uid}-fixes`} className="type-h2 max-w-[14ch]">
            {t.fixesTitle}
          </h3>
          {fixes.length > 0 ? (
            <ol role="list" className="mt-8 border-b border-line md:mt-12">
              {fixes.map((item, position) => (
                <li
                  key={item.index}
                  className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 border-t border-line py-5 md:grid-cols-[4rem_minmax(0,1fr)] md:gap-x-6 md:py-7"
                >
                  <span aria-hidden="true" className={styles.fixNum}>
                    {String(position + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="type-small text-muted">{copy.areas[item.area]}</p>
                    <p className={`mt-1.5 ${styles.fixText}`}>{item.fix}</p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="type-lead mt-8 max-w-[44ch] border-t border-line pt-6 md:mt-12">{t.allGood}</p>
          )}
        </section>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <section
            aria-labelledby={`${uid}-cta`}
            className="rounded-[var(--radius-card)] bg-surface p-6 shadow-soft sm:p-8 md:p-10 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] xl:p-12"
          >
            <h3 id={`${uid}-cta`} className="type-h3">
              {t.ctaTitle}
            </h3>
            <p className="mt-3 max-w-[42ch] text-muted">{t.ctaBody}</p>
            <LeadForm
              copy={form}
              locale={locale}
              source="check"
              context={context}
              privacyHref={privacyHref}
              whatsappHref={whatsappHref}
              whatsappLabel={whatsappLabel}
              tone="paper"
              className="mt-10"
            />
            <div className="mt-10 border-t border-line pt-6">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 font-[620]"
              >
                <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-[var(--ease-out-expo)] group-hover:bg-[length:0%_1px] group-hover:bg-right-bottom">
                  {t.whatsapp}
                </span>
                <ArrowSwap />
              </a>
            </div>
          </section>
        </div>
      </div>

      <div className="mt-16 flex flex-col items-start gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-24">
        <button type="button" onClick={onRetake} data-dir="again" className={styles.textButton}>
          <span className={styles.textLabel}>{t.retake}</span>
          <span className={styles.glyph}>
            <Arrow className="size-3.5" />
          </span>
        </button>
        <p className="type-small max-w-[52ch] text-muted">{copy.privacyNote}</p>
      </div>
    </div>
  );
}
