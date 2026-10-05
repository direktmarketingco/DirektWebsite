"use client";

import { useActionState, useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { submitLead, type LeadState } from "@/app/actions";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { ArrowSwap } from "@/components/ui/arrow";
import { site, whatsappLink } from "@/content/site";
import { format } from "@/lib/format";

type Tone = "paper" | "band";

type Props = {
  copy: Dictionary["form"];
  locale: Locale;
  /** Where the form lives, sent with the lead: "home", "contact", "check"... */
  source: string;
  /** Extra context sent with the lead, e.g. health check answers. */
  context?: string;
  privacyHref: string;
  whatsappHref: string;
  whatsappLabel: string;
  tone?: Tone;
  className?: string;
};

const initial: LeadState = { status: "idle" };
const ease = [0.16, 1, 0.3, 1] as const;

/**
 * The free-audit form: two required fields (where to look, how to reply),
 * name and message behind a disclosure. Editorial underline fields, no boxes.
 */
export function LeadForm({
  copy,
  locale,
  source,
  context,
  privacyHref,
  whatsappHref,
  whatsappLabel,
  tone = "paper",
  className = "",
}: Props) {
  const [state, action, pending] = useActionState(submitLead, initial);
  const [more, setMore] = useState(false);
  const reduce = useReducedMotion();
  const id = useId();

  const band = tone === "band";
  const text = band ? "text-on-band" : "text-ink";
  const muted = band ? "text-band-muted" : "text-muted";
  const line = band ? "border-band-line focus:border-on-band" : "border-line focus:border-ink";
  const errorText = band ? "text-[oklch(0.8_0.12_30)]" : "text-danger";
  const placeholder = band ? "placeholder:text-on-band/50" : "placeholder:text-ink/45";
  const toggleHover = band ? "hover:text-on-band" : "hover:text-ink";

  const fieldClass = `peer w-full rounded-none border-0 border-b-2 bg-transparent px-0 pt-1 pb-3 text-[1.25rem] font-[520] tracking-[-0.01em] ${text} ${line} ${placeholder} transition-colors duration-300 outline-none focus-visible:outline-none md:text-[1.4rem]`;

  if (state.status === "success") {
    return (
      <motion.div
        role="status"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className={`${text} ${className}`}
      >
        <p className="type-h2">{copy.successTitle}</p>
        <p className={`type-lead mt-4 max-w-[36ch] ${muted}`}>{copy.successBody}</p>
      </motion.div>
    );
  }

  // No lead delivery configured on the server: hand the visitor a ready-made
  // WhatsApp message and email instead, so the button always gets them to us.
  if (state.status === "error" && state.reason === "notConfigured" && state.values) {
    const v = state.values;
    const message = format(copy.fallbackMessage, {
      link: v.link,
      contact: v.contact,
      name: v.name || "-",
      message: v.message || "-",
    });
    const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(copy.fallbackSubject)}&body=${encodeURIComponent(message)}`;
    return (
      <motion.div
        role="status"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className={`${text} ${className}`}
      >
        <p className="type-h2">{copy.fallbackTitle}</p>
        <p className={`type-lead mt-4 max-w-[38ch] ${muted}`}>{copy.fallbackBody}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className={`group inline-flex h-14 items-center justify-center gap-3 rounded-full px-8 text-[1.0625rem] font-[660] transition-colors duration-300 ${
              band ? "bg-on-band text-band hover:bg-accent hover:text-on-accent" : "bg-ink text-bg hover:bg-accent hover:text-on-accent"
            }`}
          >
            {copy.fallbackWhatsApp}
            <ArrowSwap />
          </a>
          <a
            href={mailto}
            className="inline-flex h-14 items-center justify-center rounded-full border border-current/25 px-8 text-[1.0625rem] font-[620] transition-colors duration-300 hover:border-current"
          >
            {copy.fallbackEmail}
          </a>
        </div>
      </motion.div>
    );
  }

  const errors = state.status === "error" ? state.errors : undefined;
  const values = state.values;

  return (
    <form action={action} noValidate className={`${text} ${className}`}>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="source" value={source} />
      {context ? <input type="hidden" name="context" value={context} /> : null}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-hp`}>Company website</label>
        <input id={`${id}-hp`} name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-9">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-link`} className={`text-[0.9375rem] font-[600] ${muted}`}>
            {copy.linkLabel}
          </label>
          <input
            id={`${id}-link`}
            name="link"
            type="text"
            inputMode="url"
            autoComplete="url"
            required
            defaultValue={values?.link}
            placeholder={copy.linkPlaceholder}
            aria-invalid={errors?.link || undefined}
            aria-describedby={errors?.link ? `${id}-link-error` : undefined}
            className={fieldClass}
          />
          {errors?.link ? (
            <p id={`${id}-link-error`} className={`text-[0.9375rem] font-[560] ${errorText}`}>
              {copy.errors.link}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-contact`} className={`text-[0.9375rem] font-[600] ${muted}`}>
            {copy.contactLabel}
          </label>
          <input
            id={`${id}-contact`}
            name="contact"
            type="text"
            inputMode="email"
            autoComplete="email"
            required
            defaultValue={values?.contact}
            placeholder={copy.contactPlaceholder}
            aria-invalid={errors?.contact || undefined}
            aria-describedby={errors?.contact ? `${id}-contact-error` : undefined}
            className={fieldClass}
          />
          {errors?.contact ? (
            <p id={`${id}-contact-error`} className={`text-[0.9375rem] font-[560] ${errorText}`}>
              {copy.errors.contact}
            </p>
          ) : null}
        </div>

        <div>
          <button
            type="button"
            aria-expanded={more}
            aria-controls={`${id}-more`}
            onClick={() => setMore((value) => !value)}
            className={`inline-flex items-center gap-2 text-[0.9375rem] font-[600] ${muted} ${toggleHover}`}
          >
            <span
              aria-hidden="true"
              className={`inline-block transition-transform duration-300 ${more ? "rotate-45" : ""}`}
            >
              +
            </span>
            {copy.more}
          </button>
          <AnimatePresence initial={false}>
            {more ? (
              <motion.div
                id={`${id}-more`}
                initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease }}
                className="overflow-hidden"
              >
                <div className="flex flex-col gap-9 pt-8">
                  <div className="flex flex-col gap-2">
                    <label htmlFor={`${id}-name`} className={`text-[0.9375rem] font-[600] ${muted}`}>
                      {copy.nameLabel}
                    </label>
                    <input
                      id={`${id}-name`}
                      name="name"
                      type="text"
                      autoComplete="name"
                      defaultValue={values?.name}
                      className={fieldClass}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor={`${id}-message`} className={`text-[0.9375rem] font-[600] ${muted}`}>
                      {copy.messageLabel}
                    </label>
                    <textarea
                      id={`${id}-message`}
                      name="message"
                      rows={3}
                      defaultValue={values?.message}
                      className={`${fieldClass} resize-none`}
                    />
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      {state.status === "error" && state.reason !== "invalid" ? (
        <p role="alert" className={`mt-8 text-[1rem] font-[560] ${errorText}`}>
          {state.reason === "notConfigured" ? copy.errors.notConfigured : copy.errors.generic}{" "}
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            {whatsappLabel}
          </a>
        </p>
      ) : null}

      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={pending}
          className={`group inline-flex h-14 items-center justify-center gap-3 rounded-full px-8 text-[1.0625rem] font-[660] transition-[background-color,color,transform] duration-300 ease-[var(--ease-out-expo)] active:scale-[0.98] disabled:opacity-70 md:h-16 ${
            band ? "bg-on-band text-band hover:bg-accent hover:text-on-accent" : "bg-ink text-bg hover:bg-accent hover:text-on-accent"
          }`}
        >
          <span>{pending ? copy.sending : copy.submit}</span>
          {pending ? (
            <span aria-hidden="true" className="inline-flex gap-1">
              <span className="size-1.5 animate-pulse rounded-full bg-current" />
              <span className="size-1.5 animate-pulse rounded-full bg-current [animation-delay:150ms]" />
              <span className="size-1.5 animate-pulse rounded-full bg-current [animation-delay:300ms]" />
            </span>
          ) : (
            <ArrowSwap />
          )}
        </button>
        <p className={`max-w-[34ch] text-[0.875rem] leading-snug ${muted}`}>
          {copy.privacyBefore}
          <Link href={privacyHref} className="underline underline-offset-4">
            {copy.privacyLink}
          </Link>
          {copy.privacyAfter}
        </p>
      </div>
    </form>
  );
}
