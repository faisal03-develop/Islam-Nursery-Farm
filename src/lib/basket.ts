"use client";

import { useMemo, useSyncExternalStore } from "react";
import { getProduct, type Product, type Size } from "@/data/catalogue";

export type Line = { slug: string; ft: number; variety?: number; qty: number };
export type FullLine = Line & { key: string; product: Product; size: Size };

const KEY = "islam-nursery-basket";
const MAX = 999;
const EMPTY: Line[] = [];

let lines: Line[] | null = null;
const listeners = new Set<() => void>();

const keyOf = (l: Pick<Line, "slug" | "ft" | "variety">) => `${l.slug}|${l.ft}|${l.variety ?? ""}`;

/** Old or edited storage must never break the page: keep only lines the catalogue still knows. */
function clean(raw: unknown): Line[] {
  if (!Array.isArray(raw)) return EMPTY;
  return raw.flatMap((l): Line[] => {
    const product = getProduct(l?.slug);
    const qty = Math.min(MAX, Math.floor(Number(l?.qty)));
    if (!product?.sizes.some((s) => s.ft === l.ft) || !(qty > 0)) return [];
    const variety = product.varieties?.[l.variety] ? (l.variety as number) : undefined;
    return [{ slug: product.slug, ft: l.ft, variety, qty }];
  });
}

function read(): Line[] {
  if (lines === null) {
    try {
      lines = clean(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
    } catch {
      lines = EMPTY;
    }
  }
  return lines;
}

function write(next: Line[]) {
  lines = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private mode or full storage: the basket still works until the tab closes.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    lines = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function addToBasket(item: Omit<Line, "qty">, qty = 1) {
  const key = keyOf(item);
  const now = read();
  write(
    now.some((l) => keyOf(l) === key)
      ? now.map((l) => (keyOf(l) === key ? { ...l, qty: Math.min(MAX, l.qty + qty) } : l))
      : [...now, { ...item, qty }],
  );
}

export function setQuantity(key: string, qty: number) {
  write(read().flatMap((l) => (keyOf(l) !== key ? [l] : qty > 0 ? [{ ...l, qty: Math.min(MAX, qty) }] : [])));
}

export const emptyBasket = () => write(EMPTY);

const never = () => () => {};

/** `ready` is false while the page is still the server's HTML, before the saved basket is known. */
export function useBasket() {
  const now = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(never, () => true, () => false);
  return useMemo(() => {
    const full = now.map((l): FullLine => {
      const product = getProduct(l.slug)!;
      return { ...l, key: keyOf(l), product, size: product.sizes.find((s) => s.ft === l.ft)! };
    });
    return { lines: full, count: full.reduce((n, l) => n + l.qty, 0), ready };
  }, [now, ready]);
}
