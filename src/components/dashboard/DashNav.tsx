"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type DashNavItem = { href: string; label: string };

/** Role dashboard sidebar; marks the current section. */
export function DashNav({ items, title }: { items: DashNavItem[]; title: string }) {
  const pathname = usePathname();
  return (
    <nav className="dash-nav" aria-label={`${title} sections`}>
      <p className="dash-nav-title">{title}</p>
      <ul>
        {items.map((item) => {
          const active = item.href === pathname || (item.href.split("/").length > 4 && pathname.startsWith(item.href + "/"));
          return (
            <li key={item.href}>
              <Link href={item.href} className={active ? "on" : ""} aria-current={active ? "page" : undefined}>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
