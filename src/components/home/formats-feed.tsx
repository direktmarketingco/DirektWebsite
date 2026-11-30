import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { VideoKey } from "@/content/videos";
import { VideoSlot } from "@/components/ui/video-slot";
import { Avatar } from "@/components/ui/logo";

const media: VideoKey[] = ["formatReel", "formatCarousel", "formatAd"];
/** Staggered tops: a feed, not a card grid. */
const offsets = ["md:mt-0", "md:mt-16", "md:mt-6"];

/**
 * Example posts. Job: show what "content" means in practice. Every post is
 * labelled as an example: no invented clients, likes or results.
 */
export function FormatsFeed({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.formats;

  return (
    <section aria-labelledby="formats-title" className="section-y bg-surface-2">
      <div className="page-x">
        <div className="max-w-[46rem]">
          <h2 id="formats-title" className="type-h2">
            {t.title}
          </h2>
          <p className="type-lead mt-4 max-w-[48ch] text-muted">{t.sub}</p>
        </div>

        <ul className="mt-10 grid gap-5 md:mt-14 md:grid-cols-3 md:items-start md:gap-6">
          {t.items.map((item, i) => (
            <li key={item.kind} className={offsets[i]}>
              <article className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-bg">
                <header className="flex items-center justify-between gap-3 px-4 py-3">
                  <p className="flex items-center gap-2.5 text-[0.875rem]">
                    <Avatar className="size-8" />
                    <strong className="font-[650]">direkt</strong>
                    <span className="text-muted">{item.kind}</span>
                  </p>
                  <span className="rounded-full bg-surface-2 px-2.5 py-1 text-[0.75rem] font-[640]">
                    {t.example}
                  </span>
                </header>
                <VideoSlot
                  name={media[i]}
                  locale={locale}
                  className="aspect-[4/5]"
                  sizes="(min-width: 768px) 30vw, 100vw"
                />
                <p className="px-4 py-4 text-[1rem] leading-snug">{item.caption}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
