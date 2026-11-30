import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { CheckIntro } from "@/components/check/check-intro";
import { HealthCheck } from "@/components/check/health-check";
import { isAnswer } from "@/components/check/quiz-model";

const QUIZ_ID = "check-quiz";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: paths.check,
    title: dict.meta.pageTitles.check,
    description: dict.check.sub,
  });
}

export default async function HealthCheckPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const { q1 } = await searchParams;
  const firstAnswer = typeof q1 === "string" && isAnswer(q1) ? q1 : null;

  return (
    <>
      <CheckIntro locale={locale} dict={dict} quizId={QUIZ_ID} />
      <HealthCheck
        id={QUIZ_ID}
        copy={dict.check}
        form={dict.form}
        locale={locale}
        initialQ1={firstAnswer}
        privacyHref={localePath(locale, paths.privacy)}
        labels={{ region: dict.nav.check, whatsapp: dict.cta.whatsapp }}
      />
    </>
  );
}
