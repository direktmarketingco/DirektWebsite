import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { serviceSlugs, serviceVisuals, type ServiceSlug } from "@/content/services";
import { whatsappLink } from "@/content/site";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { VideoSlot } from "@/components/ui/video-slot";

type Props = { locale: Locale; dict: Dictionary; slug: ServiceSlug };

/**
 * Service hero. Job: confirm "this is my problem, and they solve it".
 * Breadcrumb, the client's own words, the name as H1, the intro and the action.
 */
export function ServiceHero({ locale, dict, slug }: Props) {
  const item = dict.services.items[slug];

  return (
    <header className="page-x pt-8 pb-14 md:pt-12 md:pb-20">
      <nav aria-label="Breadcrumb" className="text-[0.875rem] text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href={localePath(locale)} className="hover:text-ink">
              {dict.nav.homeTab}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={localePath(locale, paths.services)} className="hover:text-ink">
              {dict.nav.services}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">
            {item.story}
          </li>
        </ol>
      </nav>

      <div className="mt-8 grid grid-cols-12 gap-x-6 gap-y-10 md:mt-12">
        <div className="col-span-12 flex flex-col lg:col-span-7">
          <p className="w-fit max-w-[30rem] rounded-[var(--radius-md)] rounded-bl-[6px] bg-surface-2 px-5 py-3.5 text-[1.0625rem] leading-snug">
            <span className="sr-only">{dict.home.stories.problemLabel}: </span>“{item.problem}”
          </p>
          <h1 className="type-h1 mt-8">{item.name}</h1>
          <p className="type-lead mt-6 max-w-[46ch] text-muted">{item.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href={localePath(locale, paths.contact)} size="lg" className="max-sm:w-full">
              {dict.cta.audit}
            </ButtonLink>
            <TextLink href={whatsappLink()}>{dict.cta.whatsapp}</TextLink>
          </div>
        </div>
        <div className="col-span-12 sm:col-span-8 lg:col-span-5">
          {/* The service's stock clip when it exists, otherwise its Direkt mockup. */}
          <VideoSlot
            name={serviceVisuals[slug].video}
            locale={locale}
            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 66vw, 100vw"
            className="aspect-[4/5] rounded-[var(--radius-md)]"
            controls={{ pause: dict.home.studio.pause, play: dict.home.studio.play }}
            eager
          />
        </div>
      </div>
    </header>
  );
}

/** What is included. Job: answer "what exactly do I get?". Not a sequence, so no numbers. */
export function ServiceIncluded({ dict, slug }: Omit<Props, "locale">) {
  const item = dict.services.items[slug];

  return (
    <section aria-labelledby="included-title" className="section-y-sm border-t border-line">
      <div className="page-x grid grid-cols-12 gap-x-6 gap-y-8">
        <h2 id="included-title" className="type-h2 col-span-12 lg:col-span-4">
          {dict.services.includesTitle}
        </h2>
        <ul className="col-span-12 grid gap-x-8 border-b border-line sm:grid-cols-2 lg:col-span-8">
          {item.deliverables.map((line) => (
            <li key={line} className="border-t border-line py-4 text-[1.0625rem] leading-snug font-[540]">
              {line}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Fit and outcome. Job: let the visitor qualify themselves. */
export function ServiceFit({ dict, slug }: Omit<Props, "locale">) {
  const item = dict.services.items[slug];

  return (
    <section aria-label={`${dict.services.goodForTitle}, ${dict.services.outcomeTitle}`} className="page-x">
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        <div className="rounded-[var(--radius-md)] bg-surface-2 p-6 md:p-9">
          <h2 className="type-label text-muted">{dict.services.goodForTitle}</h2>
          <p className="type-statement mt-4">{item.goodFor}</p>
        </div>
        <div className="rounded-[var(--radius-md)] bg-band p-6 text-on-band md:p-9">
          <h2 className="type-label text-band-muted">{dict.services.outcomeTitle}</h2>
          <p className="type-statement mt-4">{item.outcome}</p>
        </div>
      </div>
    </section>
  );
}

/** The other services as story-style links. Job: keep the visitor moving. */
export function OtherServices({ locale, dict, slug }: Props) {
  const others = serviceSlugs.filter((s) => s !== slug);

  return (
    <section aria-labelledby="other-title" className="section-y-sm">
      <div className="page-x">
        <h2 id="other-title" className="type-h2">
          {dict.services.otherTitle}
        </h2>
        <p className="type-lead mt-4 max-w-[48ch] text-muted">{dict.services.otherSub}</p>
      </div>
      <ul className="rail mt-8 flex gap-5 overflow-x-auto px-5 pb-2 md:gap-8 md:px-8 xl:mx-auto xl:max-w-[1280px] xl:px-12">
        {others.map((s) => (
          <li key={s} className="shrink-0">
            <Link
              href={localePath(locale, paths.service(s))}
              className="group flex w-[84px] flex-col items-center gap-2.5 rounded-xl md:w-[104px]"
            >
              <span className="block size-[78px] rounded-full border-[3px] border-accent p-[3px] md:size-[98px]">
                <Photo
                  name={serviceVisuals[s].image}
                  locale={locale}
                  sizes="98px"
                  decorative
                  className="size-full rounded-full"
                  imgClassName="transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.06]"
                />
              </span>
              <span className="text-center text-[0.8125rem] leading-tight font-[620] md:text-[0.9375rem]">
                {dict.services.items[s].story}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
