import type { StaticImageData } from "next/image";

import buddha from "@/assets/fruit/buddhas-hand.jpg";
import fig from "@/assets/fruit/fig.jpg";
import figYellow from "@/assets/fruit/fig-yellow.jpg";
import lime from "@/assets/fruit/lime.jpg";
import mango from "@/assets/fruit/mango.jpg";
import mulberry from "@/assets/fruit/mulberry.jpg";
import papaya from "@/assets/fruit/papaya.jpg";
import peach from "@/assets/fruit/peach.jpg";
import pear from "@/assets/fruit/pear.jpg";
import pineapple from "@/assets/fruit/pineapple.jpg";
import apple from "@/assets/farm/apple.jpg";
import avocado from "@/assets/farm/avocado.jpg";
import mangoBig from "@/assets/farm/mango-big.jpg";
import mangoShed from "@/assets/farm/mango-shed.jpg";
import mulberryTree from "@/assets/farm/mulberry-tree.jpg";
import papayaField from "@/assets/farm/papaya-field.jpg";
import papayaYoung from "@/assets/farm/papaya-young.jpg";
import rose from "@/assets/farm/rose.jpg";
import rosemary from "@/assets/farm/rosemary.jpg";
import strawberry from "@/assets/farm/strawberry.jpg";

/**
 * The farm's own photos, uncut. The first is the plant's main photo: portrait shapes fit the arch best.
 * Kept apart from the catalogue, so the order code on Cloudflare can read prices without carrying pictures.
 */
const photos: Record<string, [StaticImageData, ...StaticImageData[]]> = {
  "grafted-mango": [mango, mangoBig, mangoShed],
  fig: [fig],
  "seedless-persian-lime": [lime],
  "red-lady-papaya": [papayaField, papayaYoung],
  mulberry: [mulberry, mulberryTree],
  "buddhas-hand-citron": [buddha],
  "yellow-king-papaya": [papaya],
  "doughnut-peach": [peach],
  "desert-king-fig": [figYellow],
  pear: [pear],
  "grafted-hass-avocado": [avocado],
  "anna-apple": [apple],
  "variegated-pineapple": [pineapple],
  rose: [rose],
  "strawberry-wholesale": [strawberry],
  rosemary: [rosemary],
};

export function photosOf(slug: string) {
  const found = photos[slug];
  if (!found) throw new Error(`Add a photo for "${slug}" in src/data/photos.ts`);
  return found;
}
