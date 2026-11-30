"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/icons";

type TabItem = {
  href: string;
  label: string;
  icon: IconName;
  /** The red "send a message" button in the middle. */
  primary?: boolean;
  /** Active only on this exact path (the home tab). */
  exact?: boolean;
};

/**
 * Phone navigation: a floating pill at the bottom, like the apps the audience
 * uses every day. Hidden from md up, where the header carries the links.
 */
export function TabBar({ items, label }: { items: TabItem[]; label: string }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label={label}
      className="fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-40 md:hidden"
    >
      <ul className="flex h-[68px] items-center justify-around rounded-full bg-bg px-2 shadow-float">
        {items.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

          if (item.primary) {
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-label={item.label}
                  aria-current={active ? "page" : undefined}
                  className="flex size-[52px] items-center justify-center rounded-full bg-accent text-on-accent transition-transform duration-[120ms] active:scale-[0.94]"
                >
                  <Icon name={item.icon} />
                </Link>
              </li>
            );
          }

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="flex min-w-[56px] flex-col items-center gap-0.5 rounded-xl px-1 py-1 text-[0.6875rem] leading-tight font-[600] text-ink aria-[current=page]:text-accent"
              >
                <Icon name={item.icon} />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
