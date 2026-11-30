import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { TextLink } from "@/components/ui/button";
import { PackagesTable } from "./packages-table";

/** Homepage packages. Job: answer "what would working with you include?". No prices. */
export function PackagesSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.packages;

  return (
    <section aria-labelledby="packages-title" className="section-y bg-surface-2">
      <div className="page-x">
        <div className="max-w-[46rem]">
          <h2 id="packages-title" className="type-h2">
            {t.title}
          </h2>
          <p className="type-lead mt-4 max-w-[48ch] text-muted">{t.sub}</p>
        </div>

        <PackagesTable
          locale={locale}
          dict={dict}
          className="mt-10 md:mt-14"
          action={<TextLink href={localePath(locale, paths.packages)}>{dict.cta.packages}</TextLink>}
        />
      </div>
    </section>
  );
}
