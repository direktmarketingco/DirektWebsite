import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { images, type ImageKey } from "@/content/images";
import { SplitReveal } from "@/components/motion/split-reveal";
import { Photo } from "@/components/ui/photo";
import styles from "./page-intro.module.css";

type PageIntroProps = {
  locale: Locale;
  title: string;
  sub?: string;
  photo?: ImageKey;
  /** Extra content under the sub: facts, buttons, links. */
  children?: ReactNode;
};

/**
 * Opening block of every inner page. The title runs wide; the sub (and any
 * children) sits offset to the right, or on the left when a photo takes the
 * right side. Same spacing below the header on every page.
 */
export function PageIntro({ locale, title, sub, photo, children }: PageIntroProps) {
  const image = photo ? images[photo] : null;
  const portrait = image ? image.height > image.width : false;
  const hasText = Boolean(sub) || Boolean(children);

  const textPlacement = photo
    ? "md:col-span-9 lg:col-span-5"
    : "md:col-span-8 md:col-start-5 lg:col-span-5 lg:col-start-8";

  const photoPlacement = portrait
    ? "sm:col-span-9 md:col-span-7 lg:col-span-5 lg:col-start-8"
    : "lg:col-span-6 lg:col-start-7";

  return (
    <header className="page-x pt-12 pb-16 md:pt-20 md:pb-24 lg:pt-28 lg:pb-28">
      <div className="grid grid-cols-12 gap-x-4 md:gap-x-6">
        <SplitReveal as="h1" className="type-h1 col-span-12 lg:col-span-10">
          {title}
        </SplitReveal>

        {hasText ? (
          <div className={`col-span-12 mt-8 md:mt-12 lg:mt-16 ${textPlacement}`}>
            {sub ? <p className="type-lead max-w-[46ch] text-muted">{sub}</p> : null}
            {children ? <div className={sub ? "mt-8 md:mt-10" : ""}>{children}</div> : null}
          </div>
        ) : null}

        {photo ? (
          <div className={`col-span-12 mt-12 md:mt-14 lg:mt-16 ${photoPlacement}`}>
            <Photo
              name={photo}
              locale={locale}
              eager
              sizes={
                portrait
                  ? "(min-width: 1024px) 40vw, (min-width: 640px) 70vw, 100vw"
                  : "(min-width: 1024px) 50vw, 100vw"
              }
              className={`${portrait ? "aspect-[4/5]" : "aspect-[4/3]"} rounded-[var(--radius-card)] ${styles.photo}`}
              imgClassName={styles.photoImg}
            />
          </div>
        ) : null}
      </div>
    </header>
  );
}
