import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { PageIntro } from "@/components/sections/page-intro";
import { StartLink } from "./start-link";
import styles from "./check.module.css";

/**
 * Server-rendered intro on the shared page intro: the question as the title,
 * what it takes in three short facts on hairlines, and the link down to the quiz.
 */
export function CheckIntro({
  locale,
  dict,
  quizId,
}: {
  locale: Locale;
  dict: Dictionary;
  quizId: string;
}) {
  const t = dict.check;
  const facts = [t.questionsCount, t.duration, t.noEmail];

  return (
    <PageIntro locale={locale} title={t.title} sub={t.sub}>
      <ul role="list" className={styles.facts}>
        {facts.map((fact) => (
          <li key={fact} className={styles.fact}>
            {fact}
          </li>
        ))}
      </ul>
      <StartLink target={quizId} label={t.start} className="mt-8 w-full sm:w-auto" />
    </PageIntro>
  );
}
