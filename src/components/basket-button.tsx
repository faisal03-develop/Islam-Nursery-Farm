"use client";

import Link from "next/link";
import { useBasket } from "@/lib/basket";
import { fill } from "@/i18n";
import { Basket } from "./icons";

export function BasketButton({ to, one, many }: { to: string; one: string; many: string }) {
  const { count } = useBasket();
  return (
    <Link
      href={to}
      aria-label={count === 1 ? one : fill(many, { n: count })}
      className="btn btn-sm btn-leaf latin min-h-11! gap-1.5! px-4! pb-0! md:min-h-[50px]! md:px-6!"
    >
      <Basket />
      <span aria-hidden="true">{count}</span>
    </Link>
  );
}
