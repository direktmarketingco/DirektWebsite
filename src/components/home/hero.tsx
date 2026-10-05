import { Fragment, type CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { whatsappLink } from "@/content/site";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { HeroFrame } from "./hero-frame";
import { HeroBreath } from "./hero-breath";
import { heroFit } from "./hero-fit";
import styles from "./hero.module.css";

/** One span per word, so the pointer can make each word breathe on its own. */
function Word({ children }: { children: string }) {
  return (
    <span data-word="" className={styles.word}>
      {children}
    </span>
  );
}

function Words({ words }: { words: string[] }) {
  return words.map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      {" "}
      <Word>{word}</Word>
    </Fragment>
  ));
}

const split = (text: string) => text.trim().split(/\s+/);

/**
 * Homepage hero: an orange inset frame with a poster-scale, two-line headline
 * and a photo chip set inline like a word. The entrance is pure CSS, so it
 * never waits for hydration; JS only adds the pointer breathing and the
 * scroll recede, and everything reads the same without it.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const copy = dict.home.hero;
  const lead = split(copy.titleLead);
  const [tailFirst, ...tailRest] = split(copy.titleTail);
  // Each locale gets its own size, so a shorter or longer line still fills the column.
  const fit = heroFit(copy.titleLead, copy.titleTail);
  const fitStyle = { "--fit-wide": fit.wide, "--fit-narrow": fit.narrow } as CSSProperties;

  return (
    <HeroFrame
      labelledBy="home-hero-title"
      className={`frame ${styles.root} bg-accent text-on-accent`}
    >
      <div data-hero-content="" className={`page-x ${styles.content}`}>
        <HeroBreath className={styles.titleWrap}>
          <h1 id="home-hero-title" className={styles.title} style={fitStyle}>
            <span className={styles.line}>
              <span className={styles.lineInner}>
                <Word>{lead[0]}</Word>
                <Words words={lead.slice(1)} />
              </span>
            </span>{" "}
            <span className={styles.line}>
              <span className={styles.lineInner}>
                {/* The chip and the first word never separate when the line wraps. */}
                <span className={styles.glue}>
                  <span aria-hidden="true" data-chip="" className={styles.chip}>
                    <Photo
                      name="hero"
                      locale={locale}
                      eager
                      decorative
                      sizes="(min-width: 1024px) 16rem, (min-width: 640px) 12rem, 7rem"
                      className={styles.chipPhoto}
                      imgClassName={styles.chipImg}
                    />
                  </span>
                  <Word>{tailFirst}</Word>
                </span>
                <Words words={tailRest} />
              </span>
            </span>
          </h1>
        </HeroBreath>

        <div className={styles.bottom}>
          <span aria-hidden="true" className={`${styles.rule} bg-on-accent/25`} />
          <div className="grid grid-cols-12 gap-x-4 gap-y-6 md:gap-x-6 lg:items-end">
            <div className="col-span-12 lg:col-span-7">
              <p className={`type-lead max-w-[34ch] ${styles.fade}`}>{copy.sub}</p>
              <div
                className={`mt-6 flex flex-col items-start gap-x-8 gap-y-4 sm:flex-row sm:items-center lg:mt-8 ${styles.fade} ${styles.fadeLate}`}
              >
                <ButtonLink
                  href={localePath(locale, paths.contact)}
                  variant="onAccent"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {dict.cta.audit}
                </ButtonLink>
                <TextLink href={whatsappLink()} className={styles.whatsapp}>
                  {dict.cta.whatsapp}
                </TextLink>
              </div>
            </div>
            <p
              className={`type-small col-span-12 max-w-[30ch] lg:col-span-3 lg:col-start-10 lg:justify-self-end ${styles.fade} ${styles.fadeLast}`}
            >
              {dict.cta.reassurance}
            </p>
          </div>
        </div>
      </div>
    </HeroFrame>
  );
}
