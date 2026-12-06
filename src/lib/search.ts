import { products } from "@/data/products";
import { availableOffers, bestOffer, storeCount } from "@/lib/format";
import type { CategoryId, Locale, Product } from "@/types";

export type SortKey = "relevance" | "price" | "stores";

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();
}

function tokenize(query: string) {
  return normalize(query)
    .split(/\s+/)
    .filter(Boolean);
}

function isAccessoryQuery(tokens: string[]) {
  return tokens.some((token) =>
    ["كابل", "سلك", "جراب", "بطاريه", "بطارية", "cable", "case", "battery", "charger", "شاحن"].includes(
      token,
    ),
  );
}

function scoreProduct(product: Product, tokens: string[], locale: Locale) {
  if (!tokens.length) return 1;

  const haystack = normalize(
    [
      product.name[locale],
      product.name.ar,
      product.name.en,
      product.brand,
      product.category,
      ...product.keywords,
    ].join(" "),
  );

  let score = 0;
  for (const token of tokens) {
    if (!haystack.includes(token)) return 0;
    score += 10;
    if (normalize(product.name[locale]).includes(token)) score += 20;
    if (normalize(product.brand).includes(token)) score += 8;
    if (product.keywords.some((keyword) => normalize(keyword).includes(token))) score += 12;
  }

  // Prefer actual devices over accessories for phone brand queries like "آيفون".
  if (!isAccessoryQuery(tokens) && product.category === "accessories") {
    score -= 40;
  }
  if (product.category === "smartphones" || product.category === "tablets") score += 15;
  if (product.featured) score += 5;
  score += Math.min(storeCount(product), 8);
  return score;
}

export function searchProducts({
  locale,
  query = "",
  category,
  sort = "relevance",
  minPrice,
  maxPrice,
  availableOnly = false,
}: {
  locale: Locale;
  query?: string;
  category?: CategoryId | "all";
  sort?: SortKey;
  minPrice?: number;
  maxPrice?: number;
  availableOnly?: boolean;
}) {
  const tokens = tokenize(query);

  let results = products
    .map((product) => ({ product, score: scoreProduct(product, tokens, locale) }))
    .filter((entry) => entry.score > 0)
    .map((entry) => entry);

  if (category && category !== "all") {
    results = results.filter((entry) => entry.product.category === category);
  }

  results = results.filter((entry) => {
    const offer = bestOffer(entry.product);
    const price = offer?.price ?? 0;
    if (availableOnly && availableOffers(entry.product).length === 0) return false;
    if (typeof minPrice === "number" && price < minPrice) return false;
    if (typeof maxPrice === "number" && price > maxPrice) return false;
    return true;
  });

  results.sort((a, b) => {
    if (sort === "price") {
      return (bestOffer(a.product)?.price ?? 0) - (bestOffer(b.product)?.price ?? 0);
    }
    if (sort === "stores") {
      return storeCount(b.product) - storeCount(a.product);
    }
    if (b.score !== a.score) return b.score - a.score;
    return (bestOffer(a.product)?.price ?? 0) - (bestOffer(b.product)?.price ?? 0);
  });

  return results.map((entry) => entry.product);
}

export function getBestOffers(category?: CategoryId) {
  return products
    .filter((product) => product.bestOffer || product.featured)
    .filter((product) => (category ? product.category === category : true))
    .filter((product) => availableOffers(product).length > 0)
    .sort((a, b) => storeCount(b) - storeCount(a) || (bestOffer(a)?.price ?? 0) - (bestOffer(b)?.price ?? 0))
    .slice(0, 12);
}

export function getSimilarProducts(product: Product, limit = 4) {
  return products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, limit);
}
