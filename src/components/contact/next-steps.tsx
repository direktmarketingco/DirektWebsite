import type { Dictionary } from "@/i18n/dictionaries";
import styles from "./contact.module.css";

/** What happens after the form: three steps as an editorial index with tall numerals. */
export function NextSteps({ dict, className = "" }: { dict: Dictionary; className?: string }) {
  const t = dict.contact;

  return (
    <section aria-labelledby="contact-next" className={className}>
      <h2 id="contact-next" className="type-h3">
        {t.nextTitle}
      </h2>
      <ol role="list" className="mt-6 border-b border-line md:mt-8">
        {t.next.map((step, index) => (
          <li key={step} className={`reveal ${styles.step}`}>
            <span aria-hidden="true" className={styles.numeral}>
              {index + 1}
            </span>
            <p className={`type-lead ${styles.stepText}`}>{step}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
