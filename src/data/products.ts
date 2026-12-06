import { buildCatalog, countByCategory } from "@/data/catalog";
import type { Product } from "@/types";

export const products: Product[] = buildCatalog();

export const categoryCounts = countByCategory(products);

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}

export const PAGE_SIZE = 24;
