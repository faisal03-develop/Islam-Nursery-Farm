"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { otherLang, type Lang } from "@/i18n";

type NavLink = { href: string; text: string };

const isRoot = (path: string) => path === "/" || path === "/ur";
const isActive = (path: string, link: string) => (isRoot(link) ? path === link : path.startsWith(link));

export function NavList({ links, path }: { links: NavLink[]; path?: string }) {
  return (
    <ul className="flex gap-0.5">
      {links.map((l) => {
        const active = path !== undefined && isActive(path, l.href);
        return (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={active ? "page" : undefined}
              className={`inline-flex min-h-[46px] items-center rounded-full px-3 text-[17px] font-[550] whitespace-nowrap hover:bg-pale lg:px-[17px] ${active ? "bg-lime hover:bg-lime" : ""}`}
            >
              {l.text}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function NavLinks({ links }: { links: NavLink[] }) {
  return <NavList links={links} path={usePathname()} />;
}

type LangLinkProps = { lang: Lang; text: string; label: string };

/** Each language has its own root layout, so this is a full page load on purpose. */
export function LangAnchor({ to, lang, text, label }: LangLinkProps & { to: string }) {
  const other = lang === "ur" ? "en" : "ur";
  return (
    <a
      href={to}
      hrefLang={other}
      aria-label={`${text}, ${label}`}
      onClick={(e) => {
        // Carry the shop's fruit filter across.
        e.currentTarget.search = window.location.search;
      }}
      className="inline-flex min-h-[46px] min-w-12 items-center justify-center rounded-full px-2 hover:bg-pale"
    >
      <span lang={other} className={other === "ur" ? "urdu pb-1 text-base leading-normal md:text-[17px]" : "latin text-base font-semibold"}>
        {text}
      </span>
    </a>
  );
}

export function LangLink(props: LangLinkProps) {
  return <LangAnchor {...props} to={otherLang(usePathname())} />;
}

type Tab = NavLink & { icon: ReactNode; external?: boolean };

/** Bottom bar on phones. A plant and the order have their own bar there. */
export function TabBar({ tabs, label }: { tabs: Tab[]; label: string }) {
  const path = usePathname();
  if (/\/shop\/.|\/checkout$/.test(path)) return null;
  return (
    <nav
      aria-label={label}
      className="fixed inset-x-0 bottom-0 z-30 flex justify-around bg-white px-2 pt-2 pb-[max(10px,env(safe-area-inset-bottom))] shadow-[0_-6px_22px_rgb(21_61_39/0.08)] md:hidden"
    >
      {tabs.map((tab) => {
        const active = !tab.external && isActive(path, tab.href);
        const className = `flex min-h-[54px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-[26px] text-[13px] leading-tight font-semibold rtl:leading-[1.7] ${active ? "bg-lime" : ""}`;
        return tab.external ? (
          <a key={tab.href} href={tab.href} className={className}>
            {tab.icon}
            {tab.text}
          </a>
        ) : (
          <Link key={tab.href} href={tab.href} aria-current={active ? "page" : undefined} className={className}>
            {tab.icon}
            {tab.text}
          </Link>
        );
      })}
    </nav>
  );
}
