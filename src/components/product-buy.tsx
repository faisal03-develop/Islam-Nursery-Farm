"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { defaultSize, getProduct } from "@/data/catalogue";
import { photosOf } from "@/data/photos";
import { fill, href, type Dict, type Lang } from "@/i18n";
import { addToBasket, useBasket } from "@/lib/basket";
import { deliveryFor, deliveryText } from "@/lib/delivery";
import { feet, rupees, visiblePrice } from "@/lib/format";
import { whatsapp } from "@/lib/whatsapp";
import { Arrow } from "./icons";
import { SizeScene } from "./size-scene";
import { Stepper } from "./stepper";

type View = "photo" | "size" | number;

export function ProductBuy({
  slug,
  lang,
  t,
  common,
  delivery,
}: {
  slug: string;
  lang: Lang;
  t: Dict["product"];
  common: Dict["common"];
  delivery: Dict["delivery"];
}) {
  const product = getProduct(slug)!;
  const photos = product.photos ?? [];
  const [main, ...more] = photosOf(slug);
  const name = product.name[lang];

  const [ft, setFt] = useState(defaultSize(product).ft);
  const [variety, setVariety] = useState(product.varieties ? 0 : undefined);
  const [qty, setQty] = useState(1);
  const [view, setView] = useState<View>("photo");
  const { lines } = useBasket();

  const size = product.sizes.find((s) => s.ft === ft)!;
  const price = visiblePrice(size);
  const how = deliveryText(delivery, deliveryFor(product, ft));
  const inBasket = lines.some((l) => l.slug === slug && l.ft === ft && l.variety === variety);
  const checkout = href(lang, "/checkout");
  const add = () => addToBasket({ slug, ft, variety }, qty);

  const shown = typeof view === "number" ? { image: more[view], alt: photos[view].alt[lang] } : { image: main, alt: name };
  const views: [View, string][] = [
    ["photo", t.photoView],
    ["size", t.sizeView],
    ...photos.map((p, i) => [i, p.label[lang]] as [View, string]),
  ];

  return (
    <section className="px-3.5 pt-2 pb-14 md:px-[clamp(14px,3vw,44px)] md:pb-24">
      <div className="mx-auto grid max-w-[1500px] gap-7 lg:grid-cols-[1.25fr_1fr] lg:gap-[clamp(32px,4.5vw,72px)]">
        <div
          className="relative h-[clamp(430px,56vw,800px)] overflow-hidden rounded-[clamp(36px,4.5vw,64px)] bg-lime"
        >
          {view === "size" && (
            <>
              <svg
                viewBox="0 0 800 190"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[24%] w-full"
              >
                <path d="M0 60C160 0 330 10 480 34S700 70 800 20V190H0z" fill="#cbe197" />
              </svg>
              <div className="absolute inset-x-[7%] top-[21%] bottom-[11%] md:top-[15%]">
                {[2, 4, 6, 8, 10].map((n) => (
                  <span
                    key={n}
                    aria-hidden="true"
                    className="absolute start-0 flex translate-y-1/2 items-center gap-2.5 text-base leading-none text-[#456236]"
                    style={{ bottom: `${n * 10}%` }}
                  >
                    <span className="h-0.5 w-5.5 rounded-full bg-[#7fa35a]" />
                    {feet(common, n)}
                  </span>
                ))}
                <div className="absolute inset-y-0 start-[14%] end-0">
                  <SizeScene ft={ft} mango={product.category === "mango"} alt={fill(t.sizeAlt, { n: ft })} personClass="text-leaf" />
                </div>
              </div>
            </>
          )}
          {view !== "size" && (
            <Image
              key={shown.image.src}
              src={shown.image}
              alt={shown.alt}
              fill
              sizes="(width < 64rem) 96vw, 54vw"
              preload={view === "photo"}
              className="object-cover"
            />
          )}
          <div role="group" aria-label={t.views} className="scroller absolute inset-x-0 top-0 flex gap-2 p-4 md:p-5.5">
            {views.map(([v, text]) => (
              <button key={v} type="button" className="chip" aria-pressed={v === view} onClick={() => setView(v)}>
                {text}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center gap-6 px-1.5 md:gap-7 lg:pe-[clamp(6px,2.4vw,36px)]">
          <div className="flex items-center justify-between gap-5">
            <h1 className="display text-[clamp(42px,5.2vw,76px)]! rtl:text-[clamp(32px,3.8vw,54px)]!">{name}</h1>
            {lang === "en" && (
              <span
                lang="ur"
                className="urdu flex h-[84px] min-w-[84px] shrink-0 items-center justify-center rounded-full bg-butter px-4 pb-3 text-[23px] leading-none font-bold max-sm:hidden"
              >
                {product.urdu}
              </span>
            )}
          </div>
          <p className="text-mute md:text-[19px]">{product.about[lang]}</p>
          <p className="flex flex-wrap items-baseline gap-x-3.5">
            <strong className="text-[40px] leading-none font-[650] tracking-[-0.035em] rtl:text-[34px] rtl:leading-[1.8] rtl:tracking-normal">
              {price === null ? common.askPrice : rupees(common, price)}
            </strong>
            {price !== null && <span className="text-mute">{size.confirmed ? t.perPlant : t.perPlantSample}</span>}
          </p>

          <div>
            <label className="block">
              <span className="flex items-baseline justify-between">
                <strong className="text-xl font-[650]">{t.height}</strong>
                <strong className="text-3xl font-[650] tracking-[-0.03em] rtl:text-2xl rtl:tracking-normal">{feet(common, ft)}</strong>
              </span>
              {product.sizes.length > 1 && (
                <input
                  type="range"
                  className="range my-1.5"
                  min={0}
                  max={product.sizes.length - 1}
                  value={product.sizes.indexOf(size)}
                  aria-valuetext={feet(common, ft)}
                  onChange={(e) => {
                    setFt(product.sizes[Number(e.target.value)].ft);
                    setView("size");
                  }}
                />
              )}
            </label>
            <p aria-live="polite">
              <strong>{how.how}</strong> {how.note}
            </p>
          </div>

          {product.varieties && (
            <div className="flex flex-col gap-3">
              <strong id="variety" className="text-xl font-[650]">
                {t.variety}
              </strong>
              <div role="group" aria-labelledby="variety" className="flex flex-wrap gap-2 [--chip:var(--color-pale)]">
                {product.varieties.map((v, i) => (
                  <button key={v.en} type="button" className="chip" aria-pressed={i === variety} onClick={() => setVariety(i)}>
                    {v[lang]}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2.5">
              <Stepper value={qty} min={1} onChange={setQty} name={name} t={common} large />
              <button type="button" onClick={add} className="btn btn-mango min-h-[62px]! flex-1 max-md:hidden!">
                {price === null ? t.add : fill(t.addTotal, { total: rupees(common, price * qty) })}
              </button>
            </div>
            <p aria-live="polite" className="min-h-7 max-md:hidden">
              {inBasket && (
                <>
                  {t.added}.{" "}
                  <Link href={checkout} className="font-semibold text-leaf underline underline-offset-4">
                    {t.goCheckout}
                  </Link>
                </>
              )}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Image
              src={more[0] ?? photosOf("grafted-mango")[1]}
              alt=""
              sizes="76px"
              className="size-[76px] shrink-0 rounded-full object-cover"
            />
            <p className="text-[17px] leading-[1.45] rtl:leading-[2]">
              <strong>{t.photoTitle}</strong> {t.photoText}{" "}
              <a
                href={whatsapp(fill(t.photoMessage, { name, ft: feet(common, ft) }))}
                className="font-semibold text-leaf underline underline-offset-4"
              >
                {t.photoLink}
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Phone: price and button stay in reach */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 bg-white px-4 pt-2.5 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-6px_22px_rgb(21_61_39/0.1)] md:hidden">
        <p className="leading-tight rtl:leading-[1.8]">
          <strong className="block text-2xl font-[650] tracking-[-0.03em] rtl:text-xl rtl:tracking-normal">
            {price === null ? common.askPrice : rupees(common, price * qty)}
          </strong>
          <span className="text-sm text-mute">{inBasket ? t.added : `${feet(common, ft)} × ${qty}`}</span>
        </p>
        {inBasket ? (
          <Link href={checkout} className="btn btn-leaf">
            {t.goCheckout} <Arrow />
          </Link>
        ) : (
          <button type="button" onClick={add} className="btn btn-mango">
            {t.add}
          </button>
        )}
      </div>
    </section>
  );
}
