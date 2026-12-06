import type { CategoryId, LocalizedString } from "@/types";

export const categories: {
  id: CategoryId;
  slug: string;
  name: LocalizedString;
}[] = [
  { id: "smartphones", slug: "smartphones", name: { ar: "هواتف ذكية", en: "Smartphones" } },
  { id: "tablets", slug: "tablets", name: { ar: "أجهزة لوحية", en: "Tablets" } },
  { id: "laptops", slug: "laptops", name: { ar: "لابتوبات", en: "Laptops" } },
  { id: "tvs", slug: "tvs", name: { ar: "تلفزيونات", en: "Televisions" } },
  { id: "refrigerators", slug: "refrigerators", name: { ar: "ثلاجات", en: "Refrigerators" } },
  { id: "washers", slug: "washers", name: { ar: "غسالات ومجففات", en: "Washers and Dryers" } },
  { id: "kitchen", slug: "kitchen", name: { ar: "أجهزة المطبخ", en: "Kitchen Appliances" } },
  { id: "accessories", slug: "accessories", name: { ar: "إكسسوارات", en: "Accessories" } },
];

export function getCategory(id: CategoryId) {
  return categories.find((category) => category.id === id);
}
