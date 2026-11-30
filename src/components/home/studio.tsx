import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { VideoSlot } from "@/components/ui/video-slot";

/**
 * Behind the scenes band: a stock clip (no people) of the production set.
 * Job: show that content is made, not downloaded.
 */
export function Studio({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.studio;

  return (
    <section aria-labelledby="studio-title" className="frame relative min-h-[560px] bg-band text-on-band md:min-h-[640px]">
      <div className="absolute inset-0">
        <VideoSlot
          name="studio"
          locale={locale}
          tone="dark"
          controls={{ pause: t.pause, play: t.play }}
          className="size-full"
        />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-band/90 to-transparent" />
      <div className="pointer-events-none relative z-0 flex min-h-[560px] flex-col justify-end p-6 md:min-h-[640px] md:p-12">
        <h2 id="studio-title" className="type-h2 max-w-[16ch]">
          {t.title}
        </h2>
        <p className="type-lead mt-4 max-w-[44ch] text-on-band/85">{t.sub}</p>
      </div>
    </section>
  );
}
