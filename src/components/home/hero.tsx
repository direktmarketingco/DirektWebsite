import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { whatsappLink } from "@/content/site";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { HeroStoryPlayer } from "./hero-story-player";

/**
 * First screen. Job: say what Direkt does and for whom, and get the first
 * message. Headline and actions are server-rendered; the story player only
 * adds the media and its progress segments.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.hero;
  const s = t.story;

  return (
    <section aria-labelledby="hero-title" className="px-[var(--frame-gap)] pt-[var(--frame-gap)]">
      <HeroStoryPlayer
        locale={locale}
        labels={{ name: s.name, pause: s.pause, play: s.play, segment: s.segment }}
        segments={[
          { video: "heroLogo", label: s.segments[0] },
          { video: "heroUnboxing", label: s.segments[1] },
          { video: "heroCamera", label: s.segments[2] },
        ]}
      >
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6 px-5 pb-6 md:px-10 md:pb-10">
          {/* The search phrase sits inside the H1, visible, above the slogan. */}
          <h1 id="hero-title" className="col-span-12 lg:col-span-8">
            <span className="mb-4 block text-[0.9375rem] font-[650] tracking-[-0.005em] md:text-[1.0625rem]">
              {t.kicker}
            </span>
            <span className="type-display block">{t.title}</span>
          </h1>
          <div className="col-span-12 flex flex-col gap-5 lg:col-span-4">
            <p className="type-lead max-w-[38ch]">{t.sub}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href={localePath(locale, paths.contact)} size="lg" className="max-sm:w-full">
                {dict.cta.audit}
              </ButtonLink>
              <TextLink href={whatsappLink()}>{dict.cta.whatsapp}</TextLink>
            </div>
          </div>
        </div>
      </HeroStoryPlayer>
    </section>
  );
}
