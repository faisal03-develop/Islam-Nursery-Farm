import { notFound } from "next/navigation";
import { Arrow } from "@/components/icons";
import { ProductBuy } from "@/components/product-buy";
import { ProductCard } from "@/components/product-card";
import { getProduct, products, type Product } from "@/data/catalogue";
import { seasonMonths } from "@/data/farm";
import { fill, getDict, type Dict, type Lang } from "@/i18n";

/** Same fruit first, then the rest of the shop in the farm's order. */
const neighbours = (p: Product) =>
  products
    .filter((o) => o.slug !== p.slug)
    .sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category))
    .slice(0, 4);

function monthList(months: number[], t: Dict["product"], lang: Lang) {
  // [0, 1, 11] reads better as December, January, February.
  const ordered = months.includes(0) && months.includes(11) ? [11, ...months.filter((m) => m !== 11)] : months;
  const names = ordered.map((m) => t.monthNames[m]);
  return `${names.slice(0, -1).join(lang === "ur" ? "، " : ", ")} ${t.and} ${names[names.length - 1]}`;
}

export async function ProductView({ lang, params }: { lang: Lang; params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const dict = getDict(lang);
  const t = dict.product;
  const steps = [t.steps.dig, t.steps.wrap, product.grafted ? t.steps.graft : t.steps.level, t.steps.water];

  return (
    <>
      <ProductBuy key={product.slug} slug={product.slug} lang={lang} t={t} common={dict.common} delivery={dict.delivery} />

      <section className="section bg-butter text-[#4c4524]">
        <div className="wrap grid gap-9 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div className="flex flex-col gap-4">
            <h2 className="title text-ink">{t.arrives}</h2>
            <p className="max-w-[24em] md:text-[19px]">
              {product.season
                ? fill(t.arrivesText, { months: monthList(seasonMonths(product.season), t, lang) })
                : t.arrivesPot}
            </p>
          </div>
          <ol className="grid gap-x-11 gap-y-7 sm:grid-cols-2">
            {steps.map(([title, text]) => (
              <li key={title}>
                <h3 className="subtitle pb-1.5 text-ink">{title}</h3>
                {text}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="title pb-6 md:pb-8">{t.next}</h2>
          <ul className="grid grid-cols-2 gap-x-3.5 gap-y-7 lg:grid-cols-4 lg:gap-x-6">
            {neighbours(product).map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} lang={lang} dict={dict} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export function MissingPlant({ lang }: { lang: Lang }) {
  const t = getDict(lang).missing;
  return (
    <section className="wrap flex flex-col items-center gap-5 py-20 text-center">
      <h1 className="display">{t.title}</h1>
      <p className="md:text-xl">{t.text}</p>
      <a href={lang === "ur" ? "/ur/shop" : "/shop"} className="btn btn-leaf">
        {t.link} <Arrow />
      </a>
    </section>
  );
}
