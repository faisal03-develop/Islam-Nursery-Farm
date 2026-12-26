import Link from "next/link";
import { Suspense } from "react";
import { site } from "@/config/site";
import { href, type Dict, type Lang } from "@/i18n";
import { BasketButton } from "./basket-button";
import { LangAnchor, LangLink, NavLinks, NavList } from "./nav";
import { Search } from "./icons";

export function Mark({ className = "size-11 text-[15px]" }: { className?: string }) {
  return (
    <span
      lang="ur"
      aria-hidden="true"
      className={`urdu flex shrink-0 items-center justify-center rounded-full bg-leaf pb-[0.4em] leading-none font-bold text-sprout ${className}`}
    >
      اسلام
    </span>
  );
}

export function Header({ lang, t }: { lang: Lang; t: Dict["common"] }) {
  const links = [
    { href: href(lang, "/"), text: t.home },
    { href: href(lang, "/shop"), text: t.shop },
    { href: href(lang, "/orchards"), text: t.orchards },
    { href: href(lang, "/our-farm"), text: t.farm },
  ];
  return (
    <header className="site-header px-3 pt-3 md:px-[clamp(12px,3vw,44px)]">
      <div className="hidden h-8 justify-center gap-7 text-base md:flex">
        <span>{t.address}</span>
        <span>{t.openAlways}</span>
        <a href={`tel:+${site.phoneIntl}`} dir="ltr" className="latin pt-[3px] font-semibold">
          {site.phoneDisplay}
        </a>
      </div>
      <div className="flex items-center justify-between gap-2 rounded-full bg-white p-1.5 shadow-pill md:mt-1 md:gap-6 md:p-2.5">
        <Link
          href={href(lang, "/")}
          className="inline-flex min-w-0 items-center gap-2.5 text-[17px] font-[650] tracking-[-0.02em] whitespace-nowrap md:text-xl rtl:tracking-normal"
        >
          <Mark className="size-11 text-[15px] md:size-[50px] md:text-[17px]" />
          {lang === "ur" ? site.nameUr : site.name}
        </Link>
        <nav aria-label={t.mainNav} className="hidden md:block">
          <Suspense fallback={<NavList links={links} />}>
            <NavLinks links={links} />
          </Suspense>
        </nav>
        <div className="flex items-center gap-0.5">
          <Suspense
            fallback={
              <LangAnchor to={href(lang === "ur" ? "en" : "ur", "/")} lang={lang} text={t.otherLang} label={t.otherLangLabel} />
            }
          >
            <LangLink lang={lang} text={t.otherLang} label={t.otherLangLabel} />
          </Suspense>
          <Link
            href={href(lang, "/shop#search")}
            aria-label={t.search}
            className="hidden size-12 items-center justify-center rounded-full hover:bg-pale lg:inline-flex"
          >
            <Search />
          </Link>
          <BasketButton to={href(lang, "/checkout")} one={t.basketOne} many={t.basket} />
        </div>
      </div>
    </header>
  );
}
