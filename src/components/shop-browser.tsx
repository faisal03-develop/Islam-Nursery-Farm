"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { showSamplePrices } from "@/config/site";
import { categories, defaultSize, products, type CategoryId, type Product } from "@/data/catalogue";
import { photosOf } from "@/data/photos";
import { fill, href, type Dict, type Lang } from "@/i18n";
import { addToBasket, useBasket } from "@/lib/basket";
import { deliveryFor } from "@/lib/delivery";
import { plantCount, rupees, visiblePrice } from "@/lib/format";
import { whatsapp } from "@/lib/whatsapp";
import { Arrow, Plus, Search } from "./icons";
import { PlantDot } from "./plant-art";
import { ProductCard } from "./product-card";

type Props = { lang: Lang; dict: Pick<Dict, "shop" | "common" | "delivery"> };
type Fruit = CategoryId | "all";
type Way = "delivered" | "truck" | "pickup";
type Sort = "farm" | "price" | "height";

/** Plants whose price is not shown go last. */
const sortPrice = (p: Product) => visiblePrice(defaultSize(p)) ?? Infinity;

const isCategory = (v: string | null): v is CategoryId => categories.some((c) => c.id === v);

const wayOf = (p: Product): Way => {
  const by = deliveryFor(p, defaultSize(p).ft);
  return by === "courier" || by === "cargo" ? "delivered" : by;
};

/** "fig tree" and "انجیر کا پودا" should both find figs. */
const FILLER = new Set(["tree", "trees", "plant", "plants", "پودا", "پودے", "درخت", "کا", "کے", "کی"]);

/** Arabic keyboards type ي and ك where Urdu uses ی and ک. */
const tidy = (text: string) => text.toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک");

const searchWords = (query: string) =>
  tidy(query)
    .split(/\s+/)
    .filter((word) => word && !FILLER.has(word));

function matches(p: Product, words: string[]) {
  const text = tidy([p.name.en, p.name.ur, p.urdu, p.search].join(" "));
  return words.every((word) => text.includes(word));
}

/** Reports ?fruit= from the address bar. Kept apart so the shop itself is in the page's HTML and never remounts. */
function FruitFromUrl({ onChange }: { onChange: (fruit: Fruit) => void }) {
  const param = useSearchParams().get("fruit");
  const fruit = isCategory(param) ? param : "all";
  useEffect(() => onChange(fruit), [fruit, onChange]);
  return null;
}

function pickFruit(fruit: Fruit) {
  window.history.replaceState(null, "", fruit === "all" ? window.location.pathname : `?fruit=${fruit}`);
}

export function ShopBrowser({ lang, dict }: Props) {
  const t = dict.shop;
  const [fruit, setFruit] = useState<Fruit>("all");
  const [query, setQuery] = useState("");
  const [hidden, setHidden] = useState<Way[]>([]);
  const [sort, setSort] = useState<Sort>("farm");
  const { lines, count } = useBasket();
  const search = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const box = search.current;
    if (!box) return;
    if (window.location.hash === "#search") box.focus();
    // Text typed on a slow phone before this script arrived.
    if (box.value) setQuery(box.value);
  }, []);

  const words = searchWords(query);
  const list = products.filter(
    (p) => (fruit === "all" || p.category === fruit) && !hidden.includes(wayOf(p)) && matches(p, words),
  );
  if (sort === "price") list.sort((a, b) => (sortPrice(a) === sortPrice(b) ? 0 : sortPrice(a) - sortPrice(b)));
  if (sort === "height") list.sort((a, b) => defaultSize(b).ft - defaultSize(a).ft);

  const inBasket = (slug: string) => lines.reduce((n, l) => (l.slug === slug ? n + l.qty : n), 0);
  const prices = lines.map((l) => visiblePrice(l.size));
  const total = prices.includes(null) ? null : lines.reduce((sum, l) => sum + l.size.price * l.qty, 0);

  const ways: [Way, string][] = [
    ["delivered", t.delivered],
    ["truck", t.truck],
    ["pickup", t.pickup],
  ];

  return (
    <>
      <Suspense>
        <FruitFromUrl onChange={setFruit} />
      </Suspense>
      <section className="tucked bg-pale pb-5 md:pb-9">
        <div className="wrap flex flex-col gap-5 pt-4 md:gap-7 md:pt-8">
          <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-4">
            <h1 className="display max-md:text-[42px]! rtl:max-md:text-[34px]!">{t.title}</h1>
            <label className="relative block w-full md:max-w-[460px]">
              <span className="pointer-events-none absolute inset-y-0 start-6 flex items-center text-leaf">
                <Search />
              </span>
              <input
                ref={search}
                id="search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={t.searchLabel}
                placeholder={t.searchPlaceholder}
                className="h-15 w-full rounded-full bg-white ps-15 pe-6 text-lg shadow-pill placeholder:text-mute md:h-16"
              />
            </label>
          </div>
          <div role="group" aria-label={t.fruit} className="scroller -mx-(--side) flex gap-2 px-(--side) md:flex-wrap">
            <button type="button" className="chip md:min-h-[58px]!" aria-pressed={fruit === "all"} onClick={() => pickFruit("all")}>
              {t.all}
            </button>
            {categories.map((c) => {
              const [image] = photosOf(c.product);
              return (
                <button
                  key={c.id}
                  type="button"
                  className="chip ps-1.5! md:min-h-[58px]! md:ps-2!"
                  aria-pressed={fruit === c.id}
                  onClick={() => pickFruit(c.id)}
                >
                  <PlantDot image={image} className="size-9 md:size-11" />
                  {c.name[lang]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pt-5 pb-16 md:pt-7 md:pb-28">
        <div className="wrap flex flex-col gap-3 md:gap-6">
          <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-3">
            <h2 className="text-xl font-[650]" aria-live="polite">
              {plantCount(dict.common, list.length)}
            </h2>
            <div className="flex flex-wrap gap-2">
              <div role="group" aria-label={t.how} className="flex flex-wrap gap-2">
                {ways.map(([way, text]) => {
                  const on = !hidden.includes(way);
                  return (
                    <button
                      key={way}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setHidden(on ? [...hidden, way] : hidden.filter((w) => w !== way))}
                      className={`min-h-[46px] rounded-full border-[1.5px] px-4 text-base font-[550] md:text-[17px] ${on ? "border-leaf bg-lime" : "border-[#8fa57f] bg-white text-mute"}`}
                    >
                      {text}
                    </button>
                  );
                })}
              </div>
              <select
                aria-label={t.sort}
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="min-h-[46px] rounded-full border-[1.5px] border-[#8fa57f] bg-white px-4 text-base font-[550] md:text-[17px]"
              >
                <option value="farm">{t.sortFarm}</option>
                <option value="price">{t.sortPrice}</option>
                <option value="height">{t.sortHeight}</option>
              </select>
            </div>
          </div>

          {list.length === 0 ? (
            <p className="py-10 md:text-[21px]">
              {t.none}{" "}
              <a
                href={whatsapp(query.trim() ? fill(dict.common.askAbout, { name: query.trim() }) : undefined)}
                className="font-semibold text-leaf underline underline-offset-4"
              >
                {t.noneLink}
              </a>
              {lang === "ur" ? "۔ " : ". "}
              {t.noneAfter}
            </p>
          ) : (
            <ul className="grid grid-cols-2 pt-1 gap-x-3.5 gap-y-7 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
              {list.map((p, i) => (
                <li key={p.slug}>
                  <ProductCard
                    product={p}
                    lang={lang}
                    dict={dict}
                    eager={i < 4}
                    action={<AddButton product={p} lang={lang} t={t} count={inBasket(p.slug)} />}
                  />
                </li>
              ))}
            </ul>
          )}
          <p className="pt-3 text-[15px] text-mute">{showSamplePrices ? t.samples : t.askNote}</p>
        </div>
      </section>

      {count > 0 && (
        <div className="pointer-events-none fixed inset-x-0 bottom-[90px] z-20 flex justify-center px-3.5 md:bottom-5">
          <Link
            href={href(lang, "/checkout")}
            className="on-dark pointer-events-auto flex min-h-[62px] items-center justify-between gap-5 rounded-full bg-ink ps-6 pe-2 text-white shadow-[0_12px_36px_rgb(21_61_39/0.3)] max-md:w-full"
          >
            <span aria-live="polite">
              {total === null
                ? plantCount(dict.common, count)
                : fill(t.inBasket, { plants: plantCount(dict.common, count), total: rupees(dict.common, total) })}
            </span>
            <span className="btn btn-sm btn-mango min-h-[46px]!">{t.checkout}</span>
          </Link>
        </div>
      )}
    </>
  );
}

function AddButton({ product, lang, t, count }: { product: Product; lang: Lang; t: Dict["shop"]; count: number }) {
  const round = "flex size-12 items-center justify-center rounded-full text-lg font-[650] md:size-[52px]";

  // Several heights or varieties: the choice belongs on the plant's own page, which the card opens.
  if (product.sizes.length > 1 || product.varieties) {
    return (
      <span aria-hidden="true" className={`${round} pointer-events-none bg-lime`}>
        {count > 0 ? <span className="latin">{count}</span> : <Arrow />}
      </span>
    );
  }
  return (
    <button
      type="button"
      onClick={() => addToBasket({ slug: product.slug, ft: product.sizes[0].ft })}
      aria-label={fill(count ? t.addAnother : t.add, { name: product.name[lang], n: count })}
      className={`${round} transition-[background-color,scale] active:scale-90 ${count ? "latin bg-mango" : "bg-leaf text-white hover:bg-deep"}`}
    >
      {count || <Plus />}
    </button>
  );
}
