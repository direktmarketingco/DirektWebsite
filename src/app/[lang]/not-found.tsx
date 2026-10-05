import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";
import { Arrow } from "@/components/ui/arrow";

/**
 * Localized 404, rendered inside the [lang] layout (unknown paths reach it through
 * the [...rest] catch-all). An orange poster: the title at poster scale and the
 * brand arrow that has taken a detour. Reaching for the way home straightens it.
 */
export default async function NotFound() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <section
      aria-labelledby="not-found-title"
      className="not-found frame mb-[var(--frame-gap)] bg-accent text-on-accent"
    >
      <div className="page-x flex min-h-[calc(100dvh-var(--header-h)-var(--frame-gap))] flex-col py-8 md:py-12">
        <p className="type-num text-[1rem] font-[680] tracking-[0.02em]">404</p>

        <h1
          id="not-found-title"
          className="mt-auto pt-16 text-[clamp(3.5rem,0.6rem+10.4vw,12rem)] leading-[0.86] font-[800] tracking-[-0.05em] text-balance [font-stretch:118%] md:pt-24"
        >
          {dict.notFound.title}
        </h1>

        <div className="mt-12 grid grid-cols-12 items-end gap-x-4 gap-y-12 md:mt-16 md:gap-x-6">
          <div className="col-span-12 md:col-span-7 lg:col-span-5">
            <p className="type-lead max-w-[34ch]">{dict.notFound.body}</p>
            <ButtonLink href={localePath(locale)} variant="onAccent" size="lg" className="mt-8">
              {dict.notFound.cta}
            </ButtonLink>
          </div>

          {/* Points back the way it came; hovering or focusing the link turns it up-right again. */}
          <div aria-hidden="true" className="col-span-12 flex justify-end md:col-span-5 lg:col-span-7">
            <span className="inline-flex -rotate-[135deg] transition-transform duration-1000 ease-out-expo motion-reduce:transition-none motion-safe:starting:rotate-0 [.not-found:has(a:focus-visible)_&]:rotate-0 [.not-found:has(a:hover)_&]:rotate-0">
              <Arrow className="size-[clamp(6.5rem,17vw,16rem)]" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
