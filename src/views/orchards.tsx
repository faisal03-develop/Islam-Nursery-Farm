import Image from "next/image";
import row from "@/assets/farm/mango-row.jpg";
import young from "@/assets/farm/papaya-young.jpg";
import { Arrow } from "@/components/icons";
import { OrchardPlanner } from "@/components/orchard-planner";
import { getDict, type Lang } from "@/i18n";

export function OrchardsView({ lang }: { lang: Lang }) {
  const dict = getDict(lang);
  const t = dict.orchards;
  return (
    <>
      <section className="tucked bg-mint">
        <div className="grid items-stretch lg:grid-cols-[1fr_1.15fr]">
          <div className="flex flex-col items-start justify-center gap-6 px-(--side) pt-10 pb-12 md:py-20">
            <h1 className="display md:text-[clamp(50px,6.8vw,104px)]! rtl:md:text-[clamp(40px,4.7vw,70px)]!">{t.title}</h1>
            <p className="max-w-[25em] text-[#2c4a3c] md:text-[21px]">{t.lede}</p>
            <a href="#planner" className="btn btn-leaf">
              {t.start} <Arrow />
            </a>
          </div>
          <Image
            src={row}
            alt={t.rowAlt}
            sizes="(width < 64rem) 100vw, 54vw"
            preload
            className="h-[clamp(320px,44vw,620px)] w-full rounded-ss-[clamp(160px,26vw,380px)] object-cover object-[50%_60%]"
          />
        </div>
      </section>

      <section id="planner" className="section">
        <div className="wrap">
          <OrchardPlanner t={t} common={dict.common} lang={lang} />
        </div>
      </section>

      <section className="pb-14 md:pb-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Image
            src={young}
            alt={t.listAlt}
            sizes="(width < 64rem) 100vw, 50vw"
            className="arch h-[clamp(360px,42vw,600px)] w-full object-cover"
          />
          <div className="flex flex-col gap-7">
            <h2 className="title">{t.list}</h2>
            <ol className="flex flex-col gap-5 md:text-[19px]">
              {t.steps.map(([title, text]) => (
                <li key={title}>
                  <h3 className="subtitle pb-1.5">{title}</h3>
                  <p className="text-mute">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
