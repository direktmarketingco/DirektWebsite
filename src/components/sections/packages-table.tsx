import type { ReactNode } from "react";
import { localeTags, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { packageIds, recommendedPackage } from "@/content/services";
import { site } from "@/content/site";
import { localePath, paths } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";
import { PackagesTableMotion } from "./packages-table-motion";
import styles from "./packages-table.module.css";

type Props = {
  locale: Locale;
  dict: Dictionary;
  /** Heading level of the package names: 3 under a section h2, 2 on the packages page. */
  headingLevel?: 2 | 3;
  /** Show the ad budget note under the table. Default true. */
  note?: boolean;
  /** Optional element on the right of the note row, e.g. a link to the packages page. */
  action?: ReactNode;
  className?: string;
};

/**
 * The three monthly packages as columns divided by hairlines (never cards).
 * Prices come from site.prices; a null price shows "price on request".
 */
export function PackagesTable({
  locale,
  dict,
  headingLevel = 3,
  note = true,
  action,
  className = "",
}: Props) {
  const copy = dict.packages;
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const contact = localePath(locale, paths.contact);

  return (
    <div className={className}>
      <PackagesTableMotion className={styles.table}>
        <span aria-hidden="true" data-rule="h" className={styles.hline} />

        {packageIds.map((id, index) => {
          const item = copy.items[id];
          const recommended = id === recommendedPackage;
          const headingId = `package-${id}`;

          return (
            <article
              key={id}
              data-col
              aria-labelledby={headingId}
              className={`${styles.column} ${recommended ? styles.recommended : ""}`}
            >
              {recommended ? (
                <span aria-hidden="true" data-fill className={styles.fill}>
                  <span data-accent className={styles.accent} />
                </span>
              ) : (
                <span aria-hidden="true" className={styles.hoverRule} />
              )}
              {index > 0 ? <span aria-hidden="true" data-rule="v" className={styles.vline} /> : null}

              <div data-row className={styles.head}>
                {/* Hangs just above the name, so names stay aligned across columns. */}
                {recommended ? (
                  <p className={`type-label ${styles.label}`}>{copy.recommended}</p>
                ) : null}
                <Heading id={headingId} className={styles.name}>
                  {item.name}
                </Heading>
              </div>

              <p data-row className={`type-lead text-muted ${styles.for}`}>
                {item.for}
              </p>

              <div data-row className={styles.price}>
                <Price amount={site.prices[id]} locale={locale} copy={copy} />
              </div>

              <ul data-row className={styles.features}>
                {item.features.map((feature) => (
                  <li key={feature} className={styles.feature}>
                    {feature}
                  </li>
                ))}
              </ul>

              <div data-row className={styles.cta}>
                <ButtonLink
                  href={contact}
                  variant={recommended ? "primary" : "outline"}
                  aria-describedby={headingId}
                >
                  {dict.cta.audit}
                </ButtonLink>
              </div>
            </article>
          );
        })}
      </PackagesTableMotion>

      {note || action ? (
        <div className="mt-8 flex flex-col gap-6 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-12">
          {note ? (
            <p className="type-small max-w-[56ch] text-pretty text-muted">{copy.adBudget}</p>
          ) : (
            <span aria-hidden="true" />
          )}
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      ) : null}
    </div>
  );
}

/** Monthly price in euro, formatted for the locale ("€1,490" / "1490 €"). */
function Price({
  amount,
  locale,
  copy,
}: {
  amount: number | null;
  locale: Locale;
  copy: Dictionary["packages"];
}) {
  if (amount === null) {
    return <p className={styles.request}>{copy.priceOnRequest}</p>;
  }

  const parts = new Intl.NumberFormat(localeTags[locale].html, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).formatToParts(amount);

  return (
    <p>
      <span className={styles.from}>{copy.from}</span>{" "}
      <span className={`type-num ${styles.amount}`}>
        {parts.map((part, index) =>
          part.type === "currency" ? (
            <span key={index} className={styles.currency}>
              {part.value}
            </span>
          ) : (
            part.value
          ),
        )}
      </span>{" "}
      <span className={styles.per}>{copy.perMonth}</span>
    </p>
  );
}
