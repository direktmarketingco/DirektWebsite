"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/i18n/config";
import { Arrow } from "@/components/ui/arrow";
import { getLenis } from "@/components/motion/smooth-scroll";
import type { NavItem } from "./nav-links";
import { LanguageSwitch } from "./language-switch";

type Props = {
  items: NavItem[];
  locale: Locale;
  labels: { menu: string; close: string; language: string; nav: string };
  cta: { href: string; label: string };
  whatsapp: { href: string; label: string };
};

const ease = [0.16, 1, 0.3, 1] as const;

export function MobileMenu({ items, locale, labels, cta, whatsapp }: Props) {
  const [isOpen, setOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    getLenis()?.stop();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      getLenis()?.start();
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-11 items-center gap-3 rounded-full bg-ink pr-4 pl-5 text-[0.95rem] font-[640] text-bg"
      >
        {isOpen ? labels.close : labels.menu}
        <span aria-hidden="true" className="relative block h-2.5 w-4">
          <span
            className={`absolute left-0 block h-[1.5px] w-full bg-current transition-transform duration-300 ease-[var(--ease-out-expo)] ${
              isOpen ? "top-[4px] rotate-45" : "top-0"
            }`}
          />
          <span
            className={`absolute left-0 block h-[1.5px] w-full bg-current transition-transform duration-300 ease-[var(--ease-out-expo)] ${
              isOpen ? "top-[4px] -rotate-45" : "top-[8px]"
            }`}
          />
        </span>
      </button>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id={panelId}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease }}
            className="fixed inset-x-0 top-[var(--header-h)] bottom-0 z-40 overflow-y-auto bg-bg"
          >
            <nav aria-label={labels.nav} className="page-x flex min-h-full flex-col pt-6 pb-10">
              <ul className="flex flex-col">
                {items.map((item, index) => (
                  <li key={item.href} className="overflow-hidden border-b border-line">
                    <motion.div
                      initial={reduce ? false : { y: "100%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.7, delay: 0.12 + 0.05 * index, ease }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className="group flex items-baseline justify-between py-4 text-[2.25rem] leading-none font-[760] tracking-[-0.035em] [font-stretch:115%] aria-[current=page]:text-accent-ink"
                      >
                        {item.label}
                        <Arrow className="size-5 text-muted transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href={cta.href}
                  onClick={() => setOpen(false)}
                  className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-accent font-[660] text-on-accent"
                >
                  {cta.label}
                  <Arrow className="size-3.5" />
                </Link>
                <a
                  href={whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 items-center justify-center rounded-full border border-ink/25 font-[620]"
                >
                  {whatsapp.label}
                </a>
              </div>

              <div className="mt-auto pt-10">
                <LanguageSwitch locale={locale} label={labels.language} tone="large" />
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
