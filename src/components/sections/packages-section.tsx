import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { SplitReveal } from "@/components/motion/split-reveal";
import { TextLink } from "@/components/ui/button";
import { PackagesTable } from "./packages-table";

/** Homepage packages: headline, the shared table, and the way to the full packages page. */
export function PackagesSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.packages;

  return (
    <section aria-labelledby="packages-title" className="section-y">
      <div className="page-x">
        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6">
          <SplitReveal
            as="h2"
            id="packages-title"
            className="type-h2 col-span-12 md:col-span-10 lg:col-span-8"
          >
            {t.title}
          </SplitReveal>
          <p className="type-lead col-span-12 mt-6 max-w-[44ch] text-muted md:col-span-8 md:mt-8 lg:col-span-5">
            {t.sub}
          </p>
        </div>

        <PackagesTable
          locale={locale}
          dict={dict}
          className="mt-16 md:mt-20 lg:mt-28"
          action={
            <TextLink href={localePath(locale, paths.packages)} arrow className="text-lg">
              {dict.cta.packages}
            </TextLink>
          }
        />
      </div>
    </section>
  );
}
