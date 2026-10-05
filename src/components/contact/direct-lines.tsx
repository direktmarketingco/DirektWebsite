import type { Dictionary } from "@/i18n/dictionaries";
import { site, viberLink, whatsappLink } from "@/content/site";
import { ArrowSwap } from "@/components/ui/arrow";
import styles from "./contact.module.css";

type Line = {
  id: string;
  label: string;
  detail: string;
  href: string;
  external?: boolean;
};

const phoneDigits = site.contact.phoneHref.replace(/\D/g, "");

/** Messaging numbers are stored as digits; show them like the phone when they match. */
function displayNumber(digits: string) {
  return digits === phoneDigits ? site.contact.phoneDisplay : `+${digits}`;
}

/** WhatsApp, Viber (when set), email and phone as large rows on hairlines. */
export function DirectLines({ dict, className = "" }: { dict: Dictionary; className?: string }) {
  const t = dict.contact;
  const viber = viberLink();

  const lines: Line[] = [
    {
      id: "whatsapp",
      label: t.whatsapp,
      detail: displayNumber(site.contact.whatsapp),
      href: whatsappLink(),
      external: true,
    },
    ...(viber && site.contact.viber
      ? [{ id: "viber", label: t.viber, detail: displayNumber(site.contact.viber), href: viber }]
      : []),
    {
      id: "email",
      label: t.email,
      detail: site.contact.email,
      href: `mailto:${site.contact.email}`,
    },
    {
      id: "phone",
      label: t.phone,
      detail: site.contact.phoneDisplay,
      href: site.contact.phoneHref,
    },
  ];

  return (
    <section aria-labelledby="contact-direct" className={className}>
      <h2 id="contact-direct" className="type-h3">
        {t.directTitle}
      </h2>
      <ul role="list" className={`mt-6 md:mt-8 ${styles.lines}`}>
        {lines.map((line) => (
          <li key={line.id}>
            <a
              href={line.href}
              {...(line.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`group ${styles.line}`}
            >
              <span className={styles.label}>{line.label}</span>
              <span className={styles.detail}>{line.detail}</span>
              <span className={styles.arrow}>
                <ArrowSwap className="size-[0.8em]" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
