import { Fragment } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/content/site";
import { format } from "@/lib/format";

/** Marker that format() puts where {email} was, so the address can become a link. */
const EMAIL_MARK = "\u0000email\u0000";

/** A dictionary paragraph with {email} filled as a mailto link. */
function WithEmail({ text }: { text: string }) {
  const parts = format(text, { email: EMAIL_MARK }).split(EMAIL_MARK);
  return parts.map((part, index) => (
    <Fragment key={index}>
      {part}
      {index < parts.length - 1 ? (
        <a
          href={`mailto:${site.contact.email}`}
          className="font-[560] break-all text-ink underline decoration-1 underline-offset-[0.2em] transition-colors duration-300 hover:text-accent-ink"
        >
          {site.contact.email}
        </a>
      ) : null}
    </Fragment>
  ));
}

const sectionId = (index: number) => `privacy-${index + 1}`;

/** Privacy notice: prose sections at reading width, with a sticky contents list on desktop. */
export function PrivacyBody({ dict }: { dict: Dictionary }) {
  const sections = dict.privacy.sections;

  return (
    <div className="page-x grid grid-cols-12 gap-x-4 pt-4 pb-24 md:gap-x-6 md:pt-8 lg:pb-40">
      <nav aria-labelledby="privacy-toc" className="hidden lg:col-span-3 lg:block">
        <div className="sticky top-[calc(var(--header-h)+2rem)]">
          <p id="privacy-toc" className="text-[0.9375rem] font-[620] text-muted">
            {dict.innerPages.privacyToc}
          </p>
          <ol className="mt-5 flex flex-col border-t border-line">
            {sections.map((section, index) => (
              <li key={section.title} className="border-b border-line">
                <a
                  href={`#${sectionId(index)}`}
                  className="group flex items-center justify-between gap-4 py-3 text-[0.975rem] font-[560] text-ink/75 transition-colors duration-300 hover:text-ink"
                >
                  {section.title}
                  <span
                    aria-hidden="true"
                    className="h-px w-6 shrink-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out-expo group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      <div className="col-span-12 lg:col-span-7 lg:col-start-5">
        {sections.map((section, index) => (
          <section
            key={section.title}
            id={sectionId(index)}
            aria-labelledby={`${sectionId(index)}-title`}
            className="border-t border-line pt-8 pb-12 md:pt-10 md:pb-16"
          >
            <h2 id={`${sectionId(index)}-title`} className="type-h3 max-w-[30ch]">
              {section.title}
            </h2>
            <p className="mt-5 max-w-[70ch] text-[1.0625rem] leading-[1.7] text-pretty md:mt-6 md:text-[1.125rem]">
              <WithEmail text={section.body} />
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
