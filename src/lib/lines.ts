import { getProduct, type Product, type Size } from "@/data/catalogue";

export type Line = { slug: string; ft: number; variety?: number; qty: number };
export type FullLine = Line & { key: string; product: Product; size: Size };

export const MAX_QTY = 999;

export const keyOf = (l: Pick<Line, "slug" | "ft" | "variety">) => `${l.slug}|${l.ft}|${l.variety ?? ""}`;

/** Trust nothing from storage or the network: keep only lines the catalogue still knows. */
export function cleanLines(raw: unknown): Line[] {
  if (!Array.isArray(raw)) return [];
  const merged = new Map<string, Line>();
  for (const line of raw.flatMap(known)) {
    const same = merged.get(keyOf(line));
    merged.set(keyOf(line), same ? { ...line, qty: Math.min(MAX_QTY, same.qty + line.qty) } : line);
  }
  return [...merged.values()];
}

function known(l: Partial<Line> | null): Line[] {
  const product = getProduct(l?.slug ?? "");
  const size = product?.sizes.find((s) => s.ft === l?.ft);
  const qty = Math.min(MAX_QTY, Math.floor(Number(l?.qty)));
  if (!product || !size || !(qty > 0)) return [];
  const variety = l?.variety !== undefined && product.varieties?.[l.variety] ? l.variety : undefined;
  return [{ slug: product.slug, ft: size.ft, variety, qty }];
}

/** Adds the catalogue's product and size to each line. */
export const fullLines = (lines: Line[]) =>
  lines.map((l): FullLine => {
    const product = getProduct(l.slug)!;
    return { ...l, key: keyOf(l), product, size: product.sizes.find((s) => s.ft === l.ft)! };
  });
