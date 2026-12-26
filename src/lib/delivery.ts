import type { Product } from "@/data/catalogue";
import type { Dict } from "@/i18n";

export type Delivery = "courier" | "cargo" | "truck" | "pickup";

/** Height decides how a plant travels. The limits are assumptions until the farm confirms its rules. */
export function deliveryFor(product: Product, ft: number): Delivery {
  if (product.pickupOnly) return "pickup";
  if (ft <= 3) return "courier";
  return ft <= 5 ? "cargo" : "truck";
}

export const deliveryText = (t: Dict["delivery"], d: Delivery) => ({
  label: t[d],
  how: t[`${d}How`],
  note: t[`${d}Note`],
});
