import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { serviceSlugs, serviceVisuals } from "@/content/services";
import { localePath, paths } from "@/lib/routes";
import { Photo } from "@/components/ui/photo";
import { ArrowSwap } from "@/components/ui/arrow";
import { TextLink } from "@/components/ui/button";
import tile from "./services-tile.module.css";

/**
 * Placement of each tile on the 12-column grid. Tiles pair up in rows: portrait
 * (4:5) on the left, landscape (4:3) on the right and pushed down far enough that
 * neither the photos nor the captions line up. Left tiles step one column right per row, the
 * forward drift of the brand arrow. Mobile zigzags between a wide portrait and an
 * indented landscape.
 */
const placement = [
  {
    aspect: "aspect-[4/5]",
    cls: "col-span-11 md:col-span-6 lg:col-start-1 lg:col-span-5",
  },
  {
    aspect: "aspect-[4/3]",
    cls: "col-start-3 col-span-10 md:col-start-7 md:col-span-6 md:mt-[72%] lg:col-start-7 lg:col-span-6 lg:mt-[48%]",
  },
  {
    aspect: "aspect-[4/5]",
    cls: "col-span-11 md:col-span-6 lg:col-start-2 lg:col-span-4",
  },
  {
    aspect: "aspect-[4/3]",
    cls: "col-start-3 col-span-10 md:col-start-7 md:col-span-6 md:mt-[72%] lg:col-start-7 lg:col-span-5 lg:mt-[42%]",
  },
  {
    aspect: "aspect-[4/5]",
    cls: "col-span-11 md:col-span-6 lg:col-start-3 lg:col-span-5",
  },
] as const;

const sizes = "(min-width: 1024px) 46vw, (min-width: 768px) 50vw, 90vw";

/** The five services as an offset two-column composition of large photos. */
export function ServicesIndex({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-label={dict.nav.services} className="pt-6 pb-24 md:pt-10 lg:pb-40">
      <div className="page-x grid grid-cols-12 gap-x-4 gap-y-16 md:gap-x-6 md:gap-y-20 lg:gap-y-28">
        {serviceSlugs.map((slug, index) => {
          const item = dict.services.items[slug];
          const place = placement[index % placement.length];
          const headingId = `service-${slug}`;
          return (
            <article key={slug} aria-labelledby={headingId} className={place.cls}>
              <Link href={localePath(locale, paths.service(slug))} className={`group ${tile.tile}`}>
                <div className={`${tile.mask} ${tile.unmask} ${place.aspect}`}>
                  <div className={tile.zoom}>
                    <Photo
                      name={serviceVisuals[slug].image}
                      locale={locale}
                      sizes={sizes}
                      className="h-full w-full"
                      imgClassName={tile.drift}
                    />
                  </div>
                </div>

                <div className="mt-5 flex items-start justify-between gap-6 md:mt-7">
                  <h2
                    id={headingId}
                    className="max-w-[16ch] text-[clamp(1.6rem,1.05rem+1.55vw,2.75rem)] leading-[1.02] font-[720] tracking-[-0.03em] text-balance [font-stretch:106%]"
                  >
                    <span className={tile.name}>{item.name}</span>
                  </h2>
                  <span className="mt-[0.35em] shrink-0 text-[1.375rem] md:text-[1.75rem]">
                    <ArrowSwap />
                  </span>
                </div>
                <p className="mt-3 max-w-[40ch] text-[1.0625rem] leading-[1.5] text-pretty text-muted md:mt-4">
                  {item.short}
                </p>
              </Link>
            </article>
          );
        })}

        {/* Fills the space beside the last tile: the one line that ties the services together. */}
        <div className="col-span-12 md:col-start-8 md:col-span-5 md:self-end lg:col-start-9 lg:col-span-4">
          <p className="type-h3 max-w-[24ch]">{dict.home.services.sub}</p>
          <TextLink href={localePath(locale, paths.packages)} arrow className="mt-7 text-[1.0625rem]">
            {dict.cta.packages}
          </TextLink>
        </div>
      </div>
    </section>
  );
}
