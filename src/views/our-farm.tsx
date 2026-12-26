import Image from "next/image";
import avocado from "@/assets/farm/avocado.jpg";
import gate from "@/assets/farm/gate.jpg";
import lab from "@/assets/farm/lab.jpg";
import mangoBig from "@/assets/farm/mango-big.jpg";
import mulberryTree from "@/assets/farm/mulberry-tree.jpg";
import field from "@/assets/farm/papaya-field.jpg";
import young from "@/assets/farm/papaya-young.jpg";
import pear from "@/assets/fruit/pear.jpg";
import { Arrow, WhatsApp } from "@/components/icons";
import { Hill } from "@/components/shapes";
import { site } from "@/config/site";
import { getDict, type Lang } from "@/i18n";
import { whatsapp } from "@/lib/whatsapp";

const stepImages = [lab, avocado, field, mangoBig];

export function OurFarmView({ lang }: { lang: Lang }) {
  const dict = getDict(lang);
  const t = dict.farm;
  const arch = "min-w-0 basis-0 object-cover";
  const facts = [
    [t.where, dict.footer.where],
    [t.plus, <bdi key="plus">{site.plusCode}</bdi>],
    [t.hours, t.hoursText],
    [t.landmark, t.landmarkText],
  ];

  return (
    <>
      <section className="tucked bg-butter">
        <div className="wrap flex flex-col items-center gap-5 pt-8 text-center md:pt-12">
          <h1 className="display max-w-[9.5em] rtl:max-w-[12em]">{t.title}</h1>
          <p className="max-w-[31em] text-[#4c4524] md:text-[21px]">{t.lede}</p>
          <a href={site.maps} className="btn btn-leaf">
            {dict.common.directions} <Arrow />
          </a>
          <div className="flex w-full items-end justify-center gap-[clamp(10px,1.8vw,26px)] pt-6">
            <Image
              src={young}
              alt={t.alt.young}
              sizes="25vw"
              loading="eager"
              className={`${arch} h-[clamp(150px,23vw,320px)] flex-1 rounded-t-[50%_52%]`}
            />
            <Image
              src={gate}
              alt={t.alt.gate}
              sizes="50vw"
              preload
              className={`${arch} h-[clamp(240px,38vw,540px)] flex-2 rounded-t-[50%_56%] object-[40%_50%]`}
            />
            <Image
              src={mulberryTree}
              alt={t.alt.mulberry}
              sizes="25vw"
              loading="eager"
              className={`${arch} h-[clamp(150px,23vw,320px)] flex-1 rounded-t-[50%_52%]`}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
          <p className="title text-[clamp(27px,3.3vw,48px)]! leading-[1.14]! text-pretty! rtl:text-[clamp(23px,2.5vw,36px)]! rtl:leading-[2.1]!">
            {t.story}
          </p>
          <div className="flex flex-col gap-5">
            <p className="text-mute md:text-[19px]">{t.storyText}</p>
            <p lang="ur" dir="rtl" className="urdu text-[22px] leading-[2.5] text-leaf">
              تمام احباب اور باغبان حضرات کی خدمت میں محبت بھرا سلام!
            </p>
          </div>
        </div>
      </section>

      <section>
        <Hill className="text-lime" />
        <div className="bg-lime pt-8 pb-16 md:pb-24">
          <div className="wrap flex flex-col gap-8 md:gap-14">
            <h2 className="title text-center">{t.ready}</h2>
            <div className="relative">
              <svg
                viewBox="0 0 1280 160"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-x-0 top-[70px] hidden h-40 w-full lg:block"
              >
                <path
                  d="M0 30C120 30 180 20 280 60S480 150 640 100 860 20 1000 60 1180 130 1280 110"
                  fill="none"
                  stroke="#7db548"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
              <ol className="relative grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                {t.steps.map(([title, text, alt], i) => (
                  <li key={title} className={`flex flex-col items-center gap-4 text-center ${i % 2 ? "lg:pt-14" : ""}`}>
                    <Image
                      src={stepImages[i]}
                      alt={alt}
                      sizes="270px"
                      className="aspect-square w-full max-w-[270px] rounded-full border-10 border-white object-cover"
                    />
                    <div className="flex max-w-[17em] flex-col gap-1.5">
                      <h3 className="subtitle">{title}</h3>
                      <p className="text-mute">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid items-center gap-9 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="flex flex-col gap-5">
            <h2 className="title">{t.check}</h2>
            <p className="text-mute md:text-xl">{t.checkText}</p>
          </div>
          <div className="flex flex-col items-start gap-4 rounded-[clamp(36px,5vw,72px)] bg-mint p-[clamp(28px,4.5vw,64px)]">
            <span className="md:text-[19px]">{t.number}</span>
            <a
              href={`tel:+${site.phoneIntl}`}
              dir="ltr"
              className="font-[family-name:var(--font-figtree)] text-[clamp(28px,9vw,36px)] md:text-[clamp(36px,5.2vw,74px)] leading-none font-[650] tracking-[-0.045em] whitespace-nowrap"
            >
              {site.phoneDisplay}
            </a>
            <div className="flex flex-wrap gap-2.5">
              <a href={whatsapp()} className="btn btn-sm btn-leaf">
                <WhatsApp /> {t.message}
              </a>
              <a href={site.facebook} className="btn btn-sm btn-white">
                {t.facebook}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-14 md:pb-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Image src={pear} alt={t.alt.pear} sizes="420px" className="arch mx-auto h-auto w-full max-w-[420px]" />
          <div className="flex flex-col items-start gap-6">
            <h2 className="title">{t.visit}</h2>
            <dl className="grid grid-cols-[90px_minmax(0,1fr)] gap-x-5 gap-y-3.5 md:grid-cols-[110px_minmax(0,1fr)] md:text-[19px]">
              {facts.map(([term, value], i) => (
                <div key={i} className="contents">
                  <dt className="text-mute">{term}</dt>
                  <dd className="font-[550]">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-2.5">
              <a href={site.maps} className="btn btn-leaf">
                {t.maps}
              </a>
              <a href={`tel:+${site.phoneIntl}`} className="btn btn-lime">
                {t.call}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
