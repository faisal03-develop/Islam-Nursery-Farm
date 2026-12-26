import type { Metadata } from "next";
import { getProduct, products } from "@/data/catalogue";
import { fill, getDict } from "@/i18n";
import { pageMeta } from "@/lib/seo";
import { ProductView } from "@/views/product";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: getDict("en").missing.title };
  const name = product.name.en;
  const text = fill(getDict("en").product.metaText, { name, about: product.about.en });
  return pageMeta("en", `/shop/${slug}`, name, text);
}

/** Every plant is built ahead of time. An address outside that list answers 404, not an empty 200. */
export const ensureStatic = "navigation";
export const instant = false;

export default function Page({ params }: Props) {
  return <ProductView lang="en" params={params} />;
}
