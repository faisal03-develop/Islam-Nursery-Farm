import type { Metadata } from "next";
import { Suspense } from "react";
import { getProduct, products } from "@/data/catalogue";
import { fill, getDict } from "@/i18n";
import { pageMeta } from "@/lib/seo";
import { ProductView } from "@/views/product";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const name = product.name.ur;
  const text = fill(getDict("ur").product.metaText, { name, about: product.about.ur });
  return pageMeta("ur", `/shop/${slug}`, name, text);
}

export default function Page({ params }: Props) {
  return (
    <Suspense>
      <ProductView lang="ur" params={params} />
    </Suspense>
  );
}
