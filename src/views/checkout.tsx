import { CheckoutForm } from "@/components/checkout-form";
import { getDict, type Lang } from "@/i18n";

export function CheckoutView({ lang }: { lang: Lang }) {
  return <CheckoutForm lang={lang} dict={getDict(lang)} />;
}
