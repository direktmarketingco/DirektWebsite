import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { packageIds, recommendedPackage } from "@/content/services";
import { localePath, paths } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";

type Props = {
  locale: Locale;
  dict: Dictionary;
  /** Heading level of the package names: 3 under a section h2, 2 on the packages page. */
  headingLevel?: 2 | 3;
  /** Show the ad budget note under the packages. Default true. */
  note?: boolean;
  /** Optional element on the right of the note row, e.g. a link to the packages page. */
  action?: ReactNode;
  className?: string;
};

/**
 * The three monthly packages, side by side. Descriptions only: no prices are
 * shown on the site (client decision, 30 Nov 2026); each package asks for a quote.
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
      <ul className="grid gap-4 md:grid-cols-3 md:items-stretch md:gap-5">
        {packageIds.map((id) => {
          const item = copy.items[id];
          const recommended = id === recommendedPackage;
          const headingId = `package-${id}`;

          return (
            <li key={id}>
              <article
                aria-labelledby={headingId}
                className={`flex h-full flex-col rounded-[var(--radius-md)] bg-bg p-6 md:p-7 ${
                  recommended ? "border-2 border-accent" : "border border-line"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <Heading
                    id={headingId}
                    className="text-[clamp(1.75rem,1.4rem+1vw,2.25rem)] leading-none font-[790] tracking-[-0.035em] [font-stretch:115%]"
                  >
                    {item.name}
                  </Heading>
                  {recommended ? (
                    <span className="shrink-0 rounded-full bg-accent px-3 py-1 text-[0.75rem] font-[650] text-on-accent">
                      {copy.recommended}
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 text-[1.0625rem] leading-snug text-muted">{item.for}</p>

                <ul className="mt-6 flex flex-1 flex-col border-b border-line">
                  {item.features.map((feature) => (
                    <li key={feature} className="border-t border-line py-3 text-[1rem] leading-snug">
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <ButtonLink
                    href={contact}
                    variant={recommended ? "primary" : "outline"}
                    aria-describedby={headingId}
                    className="w-full"
                  >
                    {dict.cta.quote}
                  </ButtonLink>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      {note || action ? (
        <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
          {note ? <p className="type-small max-w-[56ch] text-pretty text-muted">{copy.adBudget}</p> : <span />}
          {action}
        </div>
      ) : null}
    </div>
  );
}
