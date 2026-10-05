import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { ImageKey } from "@/content/images";
import { localePath, paths } from "@/lib/routes";
import { Photo } from "@/components/ui/photo";
import { ButtonLink } from "@/components/ui/button";
import { SplitReveal } from "@/components/motion/split-reveal";
import { ProcessStack } from "./process-stack";
import styles from "./process.module.css";

const SECTION_ID = "home-process";

/**
 * One art direction per step: surface, photo, and where the photo sits.
 * Steps follow the dictionary order (audit, launch, report).
 */
const panels: {
  photo: ImageKey;
  surface: string;
  body: string;
  text: string;
  frame: string;
}[] = [
  {
    photo: "serviceAds",
    surface: "bg-surface-2 text-ink",
    body: "text-muted",
    text: "lg:col-span-7",
    frame: "aspect-[4/3] lg:col-span-5 lg:col-start-8 lg:aspect-auto lg:h-full",
  },
  {
    photo: "serviceContent",
    surface: "bg-accent text-on-accent",
    body: "text-on-accent",
    text: "lg:col-span-6 lg:col-start-7",
    frame: "aspect-[4/3] lg:col-span-5 lg:col-start-1 lg:aspect-auto lg:h-full",
  },
  {
    photo: "about",
    surface: "bg-band text-on-band",
    body: "text-band-muted",
    text: "lg:col-span-8",
    frame: "aspect-[4/3] lg:col-span-4 lg:col-start-9 lg:aspect-[4/5] lg:self-end",
  },
];

/**
 * How it starts: three panels that stack like a deck. Desktop: each panel pins
 * a little lower than the last, and the one beneath settles back (scale, shade)
 * as the next arrives. Small screens: a plain stack.
 */
export function Process({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const copy = dict.home.process;

  return (
    <section aria-labelledby={`${SECTION_ID}-title`} className={`section-y-sm ${styles.root}`}>
      <div className="page-x">
        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6">
          <SplitReveal
            as="h2"
            id={`${SECTION_ID}-title`}
            className="type-h2 col-span-12 max-w-[15ch] md:col-span-10 md:col-start-3 lg:col-span-7 lg:col-start-6"
          >
            {copy.title}
          </SplitReveal>
        </div>

        <ProcessStack className="mt-12 md:mt-16 lg:mt-20">
          <ol className={styles.list}>
            {copy.steps.map((step, index) => {
              const panel = panels[index % panels.length];
              const titleId = `${SECTION_ID}-step-${index}`;
              return (
                <li
                  key={step.title}
                  data-process-item
                  className={styles.item}
                  style={{ "--i": index } as CSSProperties}
                >
                  <div data-process-depth className={styles.depth}>
                    <article
                      data-process-panel
                      aria-labelledby={titleId}
                      className={`${styles.panel} relative isolate overflow-hidden rounded-[var(--radius-card)] ${panel.surface}`}
                    >
                      <div className="grid grid-cols-12 gap-x-4 gap-y-10 p-6 md:gap-x-6 md:p-10 lg:h-full lg:grid-rows-1 lg:p-12 xl:p-14">
                        <div
                          className={`col-span-12 flex flex-col gap-8 md:gap-10 lg:row-start-1 lg:h-full lg:justify-between ${panel.text}`}
                        >
                          <SplitReveal as="h3" id={titleId} className={`type-h1 ${styles.title}`}>
                            {step.title}
                          </SplitReveal>
                          <div>
                            <p className={`type-lead max-w-[38ch] ${panel.body}`}>{step.body}</p>
                            {index === 0 ? (
                              <ButtonLink
                                href={localePath(locale, paths.contact)}
                                size="lg"
                                className="mt-8 md:mt-10"
                              >
                                {dict.cta.audit}
                              </ButtonLink>
                            ) : null}
                          </div>
                        </div>

                        <Photo
                          name={panel.photo}
                          locale={locale}
                          sizes="(min-width: 1600px) 600px, (min-width: 1024px) 38vw, 92vw"
                          className={`col-span-12 rounded-[var(--radius-card)] lg:row-start-1 ${panel.frame}`}
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        data-process-shade
                        className="pointer-events-none absolute inset-0 z-10 bg-on-accent opacity-0"
                      />
                    </article>
                  </div>
                </li>
              );
            })}
          </ol>
        </ProcessStack>
      </div>
    </section>
  );
}
