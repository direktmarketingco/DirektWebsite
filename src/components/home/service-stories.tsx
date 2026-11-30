import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { serviceSlugs, serviceVisuals } from "@/content/services";
import { images } from "@/content/images";
import { TextLink } from "@/components/ui/button";
import { StoryRail, type StoryService } from "./story-rail";

/**
 * Services as story circles. Job: answer "what exactly do you do?" in one
 * glance, and let the curious tap through three frames per service.
 * Every circle is a real link to the service page, so it works without JS.
 */
export function ServiceStories({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.stories;

  const services: StoryService[] = serviceSlugs.map((slug) => {
    const item = dict.services.items[slug];
    const image = images[serviceVisuals[slug].image];
    return {
      slug,
      name: item.name,
      story: item.story,
      problem: item.problem,
      included: item.deliverables.slice(0, 3),
      outcome: item.outcome,
      href: localePath(locale, paths.service(slug)),
      image: { src: image.src, alt: image.alt[locale], position: image.position },
    };
  });

  return (
    <section aria-labelledby="stories-title" className="section-y-sm">
      <div className="page-x">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div className="max-w-[44rem]">
            <h2 id="stories-title" className="type-h2">
              {t.title}
            </h2>
            <p className="type-lead mt-4 max-w-[48ch] text-muted">{t.sub}</p>
          </div>
          <TextLink href={localePath(locale, paths.services)}>{dict.cta.allServices}</TextLink>
        </div>
      </div>

      <StoryRail
        services={services}
        labels={{
          viewer: t.viewerLabel,
          close: t.close,
          prev: t.prev,
          next: t.next,
          pause: t.pause,
          play: t.play,
          problem: t.problemLabel,
          included: t.includedLabel,
          outcome: t.outcomeLabel,
          open: t.open,
          audit: dict.cta.audit,
        }}
        auditHref={localePath(locale, paths.contact)}
      />
    </section>
  );
}
