import { CURRENCY, LOCALE } from "@/lib/constants";

export function formatPrice(price: number) {
  return new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency: CURRENCY,
  }).format(price);
}
