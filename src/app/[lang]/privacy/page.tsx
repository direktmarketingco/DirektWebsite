import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/routes";
import { PageIntro } from "@/components/sections/page-intro";
import { PrivacyBody } from "@/components/pages/privacy-body";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: paths.privacy,
    title: dict.privacy.title,
    description: dict.privacy.intro,
  });
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <>
      <PageIntro locale={locale} title={dict.privacy.title} sub={dict.privacy.intro}>
        <p className="type-small text-muted">{dict.privacy.updated}</p>
      </PageIntro>
      <PrivacyBody dict={dict} />
    </>
  );
}
