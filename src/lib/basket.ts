"use client";

import { useMemo, useSyncExternalStore } from "react";
import { cleanLines, fullLines, keyOf, MAX_QTY, type Line } from "./lines";

const KEY = "islam-nursery-basket";
const EMPTY: Line[] = [];

let lines: Line[] | null = null;
const listeners = new Set<() => void>();

function read(): Line[] {
  if (lines === null) {
    try {
      lines = cleanLines(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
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
      ? now.map((l) => (keyOf(l) === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l))
      : [...now, { ...item, qty }],
  );
}

export function setQuantity(key: string, qty: number) {
  write(read().flatMap((l) => (keyOf(l) !== key ? [l] : qty > 0 ? [{ ...l, qty: Math.min(MAX_QTY, qty) }] : [])));
}

export const emptyBasket = () => write(EMPTY);

const never = () => () => {};

/** `ready` is false while the page is still the server's HTML, before the saved basket is known. */
export function useBasket() {
  const now = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(never, () => true, () => false);
  return useMemo(() => {
    const full = fullLines(now);
    return { lines: full, count: full.reduce((n, l) => n + l.qty, 0), ready };
  }, [now, ready]);
}
