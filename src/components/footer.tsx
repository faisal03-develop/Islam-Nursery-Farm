import Link from "next/link";
import { site } from "@/config/site";
import { fill, href, type Dict, type Lang } from "@/i18n";
import { whatsapp } from "@/lib/whatsapp";
import { Arrow } from "./icons";
import { Hill } from "./shapes";

const link = "w-fit underline decoration-white/40 underline-offset-4 hover:decoration-white";

export function Footer({ lang, dict }: { lang: Lang; dict: Dict }) {
  const t = dict.footer;
  return (
    <footer className="on-dark text-white">
      <Hill flip className="text-deep" />
      <div className="bg-deep pt-4 pb-10 max-md:pb-[118px] md:pt-6">
        <div className="wrap flex flex-col gap-10">
          <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-2">
            <p className="title max-w-[12em] text-[clamp(30px,3.2vw,46px)]!">{t.line}</p>
            <p lang="ur" dir="rtl" className="urdu text-[clamp(38px,6vw,84px)] leading-[2] font-bold whitespace-nowrap text-sprout">
              {site.nameUr}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-1.5">
              <h2 className="text-xl font-[650]">{t.find}</h2>
              <span>{t.where}</span>
              <span>{t.hours}</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <h2 className="text-xl font-[650]">{t.talk}</h2>
              <a href={whatsapp()} className={link}>
                {fill(t.whatsapp, { phone: `\u2066${site.phoneDisplay}\u2069` })}
              </a>
              <a href={site.facebook} className={link}>
                {fill(t.facebook, { n: site.facebookFollowers })}
              </a>
            </div>
            <div className="flex flex-col gap-1.5">
              <h2 className="text-xl font-[650]">{t.buy}</h2>
              <Link href={href(lang, "/shop")} className={link}>
                {t.all}
              </Link>
              <Link href={href(lang, "/orchards")} className={link}>
                {t.planner}
              </Link>
              <Link href={href(lang, "/our-farm")} className={link}>
                {dict.common.farm}
              </Link>
            </div>
            <div>
              <a href={site.maps} className="btn btn-mango">
                {dict.common.directions} <Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
