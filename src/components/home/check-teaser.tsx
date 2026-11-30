import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { format } from "@/lib/format";
import { TextLink } from "@/components/ui/button";
import { Avatar } from "@/components/ui/logo";

const answers = ["yes", "no", "unsure"] as const;

/**
 * The health check as a poll. Job: start the quiz right here. Each option is
 * a plain link that opens the quiz at question two with the answer in the
 * URL, so it works without JavaScript.
 */
export function CheckTeaser({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.check;
  const check = dict.check;
  const href = localePath(locale, paths.check);
  const total = check.questions.length;

  return (
    <section aria-labelledby="check-teaser-title" className="section-y">
      <div className="page-x">
        <div className="max-w-[44rem]">
          <h2 id="check-teaser-title" className="type-h2">
            {t.title}
          </h2>
          <p className="type-lead mt-4 max-w-[46ch] text-muted">{t.body}</p>
        </div>

        {/* The poll: question left, answers right on desktop; stacked on phones. */}
        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-6 rounded-[var(--radius-md)] border border-line p-5 md:mt-14 md:p-8">
          <div className="col-span-12 lg:col-span-6">
            <p className="flex items-center gap-2.5 text-[0.875rem]">
              <Avatar className="size-8" />
              <strong className="font-[650]">direkt</strong>
              <span className="type-num text-muted">{format(check.progress, { n: 1, total })}</span>
            </p>
            <h3 id="check-teaser-question" className="type-h3 mt-5 max-w-[24ch]">
              {check.questions[0].q}
            </h3>
            <div className="mt-6">
              <TextLink href={href}>{dict.cta.check}</TextLink>
            </div>
          </div>

          <ul
            aria-labelledby="check-teaser-question"
            className="col-span-12 flex flex-col gap-2.5 self-center lg:col-span-6"
          >
            {answers.map((answer) => (
              <li key={answer}>
                <Link
                  href={`${href}?q1=${answer}`}
                  className="flex min-h-[56px] items-center rounded-[var(--radius-sm)] border-[1.5px] border-transparent bg-surface-2 px-5 text-[1.0625rem] font-[620] transition-colors duration-200 hover:border-accent"
                >
                  {check[answer]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
