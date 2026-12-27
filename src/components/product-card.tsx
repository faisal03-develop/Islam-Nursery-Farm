import Link from "next/link";
import type { ReactNode } from "react";
import { defaultSize, type Product } from "@/data/catalogue";
import { photosOf } from "@/data/photos";
import { href, type Dict, type Lang } from "@/i18n";
import { deliveryFor } from "@/lib/delivery";
import { feet, priceLabel } from "@/lib/format";
import { PlantArch } from "./plant-art";

/** `action` holds the add button in the shop; elsewhere the card is only a link. */
export function ProductCard({
  product,
  lang,
  dict,
  action,
  eager,
}: {
  product: Product;
  lang: Lang;
  dict: Pick<Dict, "common" | "delivery">;
  action?: ReactNode;
  eager?: boolean;
}) {
  const size = defaultSize(product);
  return (
    <article className="relative flex h-full flex-col gap-3">
      <div className="lift">
        <PlantArch
          image={photosOf(product.slug)[0]}
          eager={eager}
          sizes="(width < 48rem) 48vw, (width < 64rem) 32vw, 24vw"
        />
      </div>
      <div className="flex items-end justify-between gap-2">
        <div className="min-w-0 leading-[1.3] rtl:leading-[1.95]">
          <h3 className="text-[17px] leading-[1.2] font-[650] tracking-[-0.015em] md:text-xl rtl:leading-[1.95] rtl:tracking-normal">
            <Link href={href(lang, `/shop/${product.slug}`)} className="after:absolute after:inset-0 after:content-['']">
              {product.name[lang]}
            </Link>
          </h3>
          <p className="text-[15px] text-mute md:text-base">
            {feet(dict.common, size.ft)}
            {lang === "ur" ? "، " : ", "}
            {dict.delivery[deliveryFor(product, size.ft)]}
          </p>
          <p className="text-lg font-[650] md:text-xl">{priceLabel(dict.common, size)}</p>
        </div>
        {action && <div className="relative z-10 has-[span[aria-hidden]:only-child]:pointer-events-none has-[button]:pointer-events-auto">{action}</div>}
      </div>
    </article>
  );
}
