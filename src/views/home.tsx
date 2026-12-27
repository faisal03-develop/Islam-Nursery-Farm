import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import figYellow from "@/assets/fruit/fig-yellow.jpg";
import figs from "@/assets/fruit/figs.jpg";
import lime from "@/assets/fruit/lime.jpg";
import papaya from "@/assets/fruit/papaya.jpg";
import peach from "@/assets/fruit/peach.jpg";
import pear from "@/assets/fruit/pear.jpg";
import gate from "@/assets/farm/gate.jpg";
import mangoTrees from "@/assets/farm/mango-big.jpg";
import row from "@/assets/farm/mango-row.jpg";
import shed from "@/assets/farm/mango-shed.jpg";
import mulberryTree from "@/assets/farm/mulberry-tree.jpg";
import { HeightDemo } from "@/components/height-demo";
import { Arrow, WhatsApp } from "@/components/icons";
import { PlantingCalendar } from "@/components/planting-calendar";
import { ProductCard } from "@/components/product-card";
import { Reviews } from "@/components/reviews";
import { Hill } from "@/components/shapes";
import { showSamplePrices, site } from "@/config/site";
import { getProduct } from "@/data/catalogue";
import { board } from "@/data/farm";
import { fill, getDict, href, type Lang } from "@/i18n";
import { monthInPakistan } from "@/lib/format";
import { whatsapp } from "@/lib/whatsapp";

const bubbles: { fruit: string; en: string; ur: string; image: StaticImageData }[] = [
  { fruit: "fig", en: "Fig", ur: "انجیر", image: figYellow },
  { fruit: "citrus", en: "Citrus", ur: "لیموں", image: lime },
  { fruit: "mango", en: "Mango", ur: "آم", image: mangoTrees },
  { fruit: "papaya", en: "Papaya", ur: "پپیتا", image: papaya },
  { fruit: "fig", en: "Mulberry", ur: "شہتوت", image: mulberryTree },
  { fruit: "stone", en: "Pear", ur: "ناشپاتی", image: pear },
  { fruit: "stone", en: "Peach", ur: "آڑو", image: peach },
];

const picks = ["fig", "grafted-mango", "yellow-king-papaya", "buddhas-hand-citron"];

export function HomeView({ lang }: { lang: Lang }) {
  const dict = getDict(lang);
  const t = dict.home;

  return (
    <>
      <section className="tucked relative overflow-hidden bg-lime">
        <div className="wrap grid items-end gap-x-[clamp(28px,4vw,64px)] gap-y-8 pt-3 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col items-start gap-6 self-center pt-6 max-lg:items-center max-lg:text-center lg:py-14 lg:pb-32">
            <h1 className="display max-w-[8.2em] rtl:max-w-[9em]">{t.title}</h1>
            <p className="max-w-[27em] text-[clamp(18px,1.5vw,21px)] text-[#2c4a36] max-md:hidden">{t.lede}</p>
            <div className="flex flex-wrap gap-3">
              <Link href={href(lang, "/shop")} className="btn btn-leaf">
                {t.shop} <Arrow />
              </Link>
              <a href={whatsapp()} className="btn btn-white max-md:hidden!">
                <WhatsApp /> {dict.common.askWhatsApp}
              </a>
            </div>
          </div>
          <div className="mx-auto flex w-full max-w-[640px] items-end gap-[clamp(12px,1.6vw,22px)]">
            <Image
              src={figs}
              alt={t.alt.figs}
              sizes="(width < 64rem) 60vw, 28vw"
              preload
              className="h-[clamp(300px,46vw,660px)] min-w-0 flex-[1.75] basis-0 rounded-t-[50%_33%] object-cover"
            />
            <Image
              src={mangoTrees}
              alt={t.alt.trees}
              sizes="(width < 64rem) 36vw, 16vw"
              loading="eager"
              className="h-[clamp(200px,30vw,430px)] min-w-0 flex-1 basis-0 rounded-t-[50%_29%] object-cover"
            />
          </div>
        </div>
        <Hill className="absolute inset-x-0 bottom-0 text-white" />
      </section>

      <section className="pt-4 pb-14 md:pb-24">
        <div className="wrap flex flex-col gap-6 md:gap-10">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <h2 className="title">{t.grow}</h2>
            <p className="flex flex-wrap gap-x-7 gap-y-1 text-[17px] text-mute">
              <span>
                <strong className="latin text-xl text-ink">{site.google.rating}</strong> {fill(t.onGoogle, { n: site.google.reviews })}
              </span>
              <span>
                <strong className="latin text-xl text-ink">{site.facebookFollowers}</strong> {t.onFacebook}
              </span>
            </p>
          </div>
          <ul className="scroller -mx-(--side) flex justify-between gap-4 px-(--side) pt-2 pb-4">
            {bubbles.map((b) => (
              <li key={b.en} className="w-[clamp(88px,11.5vw,158px)] shrink-0">
                <Link href={href(lang, `/shop?fruit=${b.fruit}`)} className="lift flex flex-col items-center gap-3 text-center">
                  <Image
                    src={b.image}
                    alt=""
                    sizes="(width < 48rem) 100px, 12vw"
                    className="aspect-square w-full rounded-full object-cover"
                  />
                  <span className="leading-tight rtl:leading-[2]">
                    <strong className="block text-[17px] font-[650] md:text-xl">{b[lang]}</strong>
                    {lang === "en" && (
                      <span lang="ur" className="urdu block text-[17px] leading-[1.9] text-leaf">
                        {b.ur}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-2.5">
            {board.map((b) => {
              const className =
                "inline-flex min-h-12 items-center gap-2.5 rounded-full bg-pale px-5 text-[17px] font-[550] hover:bg-lime";
              const text = (
                <>
                  {b[lang]}
                  {lang === "en" && (
                    <span lang="ur" className="urdu text-base leading-[1.7] text-leaf">
                      {b.ur}
                    </span>
                  )}
                </>
              );
              return (
                <li key={b.en}>
                  {b.href ? (
                    <Link href={href(lang, b.href)} className={className}>
                      {text}
                    </Link>
                  ) : (
                    <a href={whatsapp(fill(dict.common.askAbout, { name: b[lang].split(",")[0].toLowerCase() }))} className={className}>
                      {text}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="pb-14 md:pb-28">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 pb-7 md:pb-9">
            <h2 className="title">{t.ready}</h2>
            <Link href={href(lang, "/shop")} className="btn btn-sm btn-lime">
              {t.seeAll} <Arrow />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-3.5 gap-y-7 lg:grid-cols-4 lg:gap-x-6">
            {picks.map((slug, i) => (
              <li key={slug} className={i % 2 ? "lg:mt-16" : ""}>
                <ProductCard product={getProduct(slug)!} lang={lang} dict={dict} />
              </li>
            ))}
          </ul>
          <p className="pt-5 text-[15px] text-mute">{showSamplePrices ? dict.shop.samples : dict.shop.askNote}</p>
        </div>
      </section>

      <section>
        <Hill flip className="text-deep" />
        <div className="on-dark bg-deep pt-6 pb-14 text-white md:pb-20">
          <div className="wrap">
            <HeightDemo
              t={t}
              common={dict.common}
              delivery={dict.delivery}
              sizeAlt={dict.product.sizeAlt}
              sample={dict.product.perPlantSample}
              link={href(lang, "/shop/grafted-mango")}
            />
          </div>
        </div>
      </section>

      <PlantingCalendar
        lang={lang}
        t={{
          alt: t.alt,
          monthTitles: t.monthTitles,
          season: t.season,
          calendar: t.calendar,
          months: t.months,
          monthsShort: t.monthsShort,
        }}
        builtIn={monthInPakistan()}
      />

      <section className="pb-14 md:pb-28">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="flex items-end gap-3 md:gap-5">
            <Image
              src={gate}
              alt={t.alt.gate}
              sizes="(width < 64rem) 65vw, 34vw"
              className="arch h-[clamp(340px,38vw,540px)] min-w-0 flex-[2.1] basis-0 object-cover object-[38%_50%] [--arch:38%]"
            />
            <Image
              src={shed}
              alt={t.alt.shed}
              sizes="(width < 64rem) 32vw, 17vw"
              className="arch h-[clamp(210px,25vw,350px)] min-w-0 flex-1 basis-0 object-cover [--arch:28%]"
            />
          </div>
          <div className="flex flex-col items-start gap-5">
            <h2 className="title">{t.family}</h2>
            <p className="text-lg text-mute md:text-xl">{t.familyText}</p>
            <Link href={href(lang, "/our-farm")} className="btn btn-leaf">
              {t.meet} <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-pale py-14 md:py-24">
        <Reviews title={t.buyers} choose={t.chooseReview} lang={lang} />
      </section>

      <section className="px-3.5 pt-14 pb-8 md:px-[clamp(14px,3vw,44px)] md:pt-24">
        <div className="on-dark relative flex min-h-[clamp(440px,40vw,580px)] items-end overflow-hidden rounded-[clamp(36px,5vw,72px)] text-white">
          <Image src={row} alt="" fill sizes="100vw" className="object-cover object-[50%_60%]" />
          <div className="absolute inset-0 bg-linear-to-t from-[#0d2818]/92 via-[#0d2818]/62 via-45% to-transparent to-80%" />
          <div className="relative flex w-full flex-wrap items-end justify-between gap-6 p-[clamp(28px,4.5vw,68px)]">
            <div className="flex max-w-[700px] flex-col gap-3">
              <h2 className="title md:text-[clamp(40px,5.4vw,78px)]!">{t.orchard}</h2>
              <p className="max-w-[32em] md:text-xl">{t.orchardText}</p>
            </div>
            <Link href={href(lang, "/orchards")} className="btn btn-mango">
              {t.openPlanner} <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
