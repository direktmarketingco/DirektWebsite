import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { serviceSlugs, serviceVisuals } from "@/content/services";
import { Photo } from "@/components/ui/photo";

/**
 * All services as a profile grid: one 4:5 tile per service, the whole tile
 * linking to its page. Job: let the visitor find their service in one scan.
 */
export function ServicesIndex({
  locale,
  dict,
  headingLevel = 2,
}: {
  locale: Locale;
  dict: Dictionary;
  /** 2 on the services page (under the H1), 3 inside a section with its own H2. */
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <section aria-label={dict.home.services.indexLabel} className="page-x pb-16 md:pb-24">
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 md:gap-y-12 lg:grid-cols-4">
        {serviceSlugs.map((slug, i) => {
          const item = dict.services.items[slug];
          return (
            <li key={slug}>
              <Link href={localePath(locale, paths.service(slug))} className="group block rounded-[var(--radius-md)]">
                <Photo
                  name={serviceVisuals[slug].image}
                  locale={locale}
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="aspect-[4/5] rounded-[var(--radius-md)]"
                  imgClassName="transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                  eager={i < 4}
                />
                <Heading className="mt-3 text-[1.125rem] leading-tight font-[720] tracking-[-0.015em] [font-stretch:106%] group-hover:text-accent-ink md:text-[1.375rem]">
                  {item.name}
                </Heading>
                <p className="mt-1.5 text-[0.9375rem] leading-snug text-muted md:text-[1rem]">{item.short}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
