import { cities, feesConfirmed, showSamplePrices, type CityId } from "@/config/site";
import { fill, type Dict, type Lang } from "@/i18n";
import type { FullLine } from "./lines";
import { deliveryFor } from "./delivery";
import { feet, latinDigits, rupees, visiblePrice } from "./format";

/** Accepts 0300 1234567, 0300-1234567, 300 1234567, +92 300 1234567 and 0092..., in English or Urdu digits. */
export function parseMobile(input: string): string | null {
  const digits = latinDigits(input).replace(/[\s().+-]/g, "");
  const match = /^(?:0092|92|0)?(3\d{9})$/.exec(digits);
  return match ? `0${match[1]}` : null;
}

export function summarise(lines: FullLine[], cityId: CityId) {
  const coming: FullLine[] = [];
  const truck: FullLine[] = [];
  const pickup: FullLine[] = [];
  for (const line of lines) {
    const by = deliveryFor(line.product, line.ft);
    (by === "pickup" ? pickup : by === "truck" ? truck : coming).push(line);
  }

  const prices = lines.map((l) => visiblePrice(l.size));
  const known = prices.every((p) => p !== null);
  const plants = known ? lines.reduce((sum, l) => sum + l.size.price * l.qty, 0) : null;

  const city = cities.find((c) => c.id === cityId)!;
  const showFee = feesConfirmed || showSamplePrices;
  /** 0: nothing to deliver. null: a charge applies, and the farm has to name it. */
  const fee = coming.length === 0 ? 0 : showFee ? city.fee : null;

  return { coming, truck, pickup, plants, fee, city, total: plants === null ? null : plants + (fee ?? 0) };
}

/** Plants that only wait at the farm are paid for there. */
export function paymentsFor(t: Dict["checkout"], travels: boolean) {
  return travels ? t.payments : [t.payAtFarm, ...t.payments.slice(1)];
}

export type Customer = { name: string; phone: string; address: string; payment: string };

export function lineName(line: FullLine, lang: Lang) {
  const variety = line.variety === undefined ? "" : line.product.varieties![line.variety][lang];
  return [line.product.name[lang], variety].filter(Boolean).join(lang === "ur" ? "، " : ", ");
}

export function orderMessage(lines: FullLine[], cityId: CityId, customer: Customer, dict: Dict, lang: Lang, number?: number) {
  const t = dict.checkout.message;
  const c = dict.common;
  const s = summarise(lines, cityId);

  const block = (title: string, list: FullLine[]) =>
    list.length === 0
      ? []
      : [
          title,
          ...list.map((l) => {
            const price = visiblePrice(l.size);
            const sum = price === null ? "" : ` = ${rupees(c, price * l.qty)}`;
            return `- ${lineName(l, lang)}, ${feet(c, l.ft)} × ${l.qty}${sum}`;
          }),
          "",
        ];

  const needsAddress = s.coming.length + s.truck.length > 0;
  return [
    t.open,
    ...(number ? [fill(t.number, { n: number })] : []),
    "",
    ...block(t.coming, s.coming),
    ...block(t.truck, s.truck),
    ...block(t.pickup, s.pickup),
    ...(s.plants === null ? [] : [fill(t.plants, { total: rupees(c, s.plants) })]),
    ...(s.coming.length > 0
      ? [fill(t.delivery, { city: s.city[lang], fee: s.fee === null ? dict.checkout.toAgree : rupees(c, s.fee) })]
      : []),
    ...(s.total === null || s.fee === null ? [] : [fill(t.total, { total: rupees(c, s.total) })]),
    "",
    fill(t.name, { v: customer.name }),
    fill(t.phone, { v: customer.phone }),
    ...(needsAddress ? [fill(t.address, { v: `${customer.address}, ${s.city[lang]}` })] : []),
    fill(t.pay, { v: customer.payment }),
    "",
    t.close,
  ].join("\n");
}
