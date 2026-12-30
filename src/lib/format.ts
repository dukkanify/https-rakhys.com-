import type { Locale, Offer, Product } from "@/types";

export function formatPrice(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "ar" ? "ar-SA" : "en-SA", {
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function availableOffers(product: Product) {
  return product.offers.filter((offer) => offer.available);
}

export function bestOffer(product: Product): Offer | undefined {
  const offers = availableOffers(product);
  if (!offers.length) return undefined;
  return [...offers].sort((a, b) => a.price - b.price)[0];
}

export function priceRange(product: Product) {
  const offers = availableOffers(product);
  if (!offers.length) {
    const fallback = [...product.offers].sort((a, b) => a.price - b.price);
    return {
      min: fallback[0]?.price ?? 0,
      max: fallback[fallback.length - 1]?.price ?? 0,
    };
  }
  const prices = offers.map((offer) => offer.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function discountPercent(offer: Offer) {
  if (!offer.originalPrice || offer.originalPrice <= offer.price) return 0;
  return Math.round(((offer.originalPrice - offer.price) / offer.originalPrice) * 100);
}

export function storeCount(product: Product) {
  return new Set(product.offers.map((offer) => offer.storeId)).size;
}
