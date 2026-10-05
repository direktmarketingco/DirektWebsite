import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { format } from "@/lib/format";
import { ArrowSwap } from "@/components/ui/arrow";
import { TextLink } from "@/components/ui/button";
import { SplitReveal } from "@/components/motion/split-reveal";
import styles from "./check-teaser.module.css";

const answers = ["yes", "no", "unsure"] as const;

/**
 * The health check starts right here: its first question with three answers.
 * Each answer is a plain link that opens the quiz at question two with the
 * answer carried in the URL, so it works before (and without) JavaScript.
 */
export function CheckTeaser({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.check;
  const check = dict.check;
  const href = localePath(locale, paths.check);
  const total = check.questions.length;

  return (
    <section aria-labelledby="check-teaser-title" className="section-y-sm bg-surface-2">
      <div className="page-x grid grid-cols-12 gap-x-4 gap-y-14 md:gap-x-6 md:gap-y-16">
        {/* Seven columns: long Albanian words ("shëndetshëm") need the room at 1024px. */}
        <div className="col-span-12 md:col-span-10 lg:col-span-7">
          <SplitReveal as="h2" id="check-teaser-title" className="type-h2">
            {t.title}
          </SplitReveal>
          <p className="type-lead mt-6 max-w-[38ch] text-muted md:mt-8">{t.body}</p>
        </div>

        <div className="col-span-12 flex flex-col justify-end lg:col-span-5 lg:col-start-8 lg:border-l lg:border-line lg:pl-10 xl:pl-14">
          <div className="flex items-center gap-4">
            <p className="type-num shrink-0 text-[0.9375rem] font-[560] text-muted">
              {format(check.progress, { n: 1, total })}
            </p>
            <span aria-hidden="true" className={styles.track}>
              <span className={styles.fill} style={{ width: `${100 / total}%` }} />
            </span>
          </div>

          <h3 id="check-teaser-question" className="type-h3 mt-6 max-w-[26ch] md:mt-8">
            {check.questions[0].q}
          </h3>

          <ul
            aria-labelledby="check-teaser-question"
            className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col md:mt-10"
          >
            {answers.map((answer) => (
              <li key={answer} className="sm:flex-1 lg:flex-none">
                <Link
                  href={`${href}?q1=${answer}`}
                  aria-describedby="check-teaser-question"
                  className={`group ${styles.answer}`}
                >
                  <span>{check[answer]}</span>
                  <ArrowSwap className="size-[0.62em]" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 md:mt-12">
            <TextLink href={href} arrow className="text-[1.0625rem]">
              {dict.cta.check}
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
