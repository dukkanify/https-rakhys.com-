import type { Category, CategoryId } from "@/types";

export const categories: Category[] = [
  {
    id: "smartphones",
    slug: "smartphones",
    name: { ar: "هواتف ذكية", en: "Smartphones" },
    group: { ar: "الجوالات والأجهزة", en: "Mobiles & Devices" },
    image: "/products/phone.jpg",
  },
  {
    id: "tablets",
    slug: "tablets",
    name: { ar: "أجهزة لوحية", en: "Tablets" },
    group: { ar: "الجوالات والأجهزة", en: "Mobiles & Devices" },
    image: "/products/tablet.jpg",
  },
  {
    id: "wearables",
    slug: "wearables",
    name: { ar: "ساعات وسوارات ذكية", en: "Wearables" },
    group: { ar: "الجوالات والأجهزة", en: "Mobiles & Devices" },
    image: "/products/phone.jpg",
  },
  {
    id: "laptops",
    slug: "laptops",
    name: { ar: "لابتوبات", en: "Laptops" },
    group: { ar: "أجهزة الكمبيوتر", en: "Computers" },
    image: "/products/laptop.jpg",
  },
  {
    id: "desktops",
    slug: "desktops",
    name: { ar: "أجهزة مكتبية", en: "Desktops" },
    group: { ar: "أجهزة الكمبيوتر", en: "Computers" },
    image: "/products/laptop.jpg",
  },
  {
    id: "storage",
    slug: "storage",
    name: { ar: "تخزين وذاكرة", en: "Storage & Memory" },
    group: { ar: "أجهزة الكمبيوتر", en: "Computers" },
    image: "/products/case.jpg",
  },
  {
    id: "networking",
    slug: "networking",
    name: { ar: "شبكات وإنترنت", en: "Networking" },
    group: { ar: "أجهزة الكمبيوتر", en: "Computers" },
    image: "/products/cable.jpg",
  },
  {
    id: "printers",
    slug: "printers",
    name: { ar: "طابعات وماسحات", en: "Printers & Scanners" },
    group: { ar: "أجهزة الكمبيوتر", en: "Computers" },
    image: "/products/laptop.jpg",
  },
  {
    id: "tvs",
    slug: "tvs",
    name: { ar: "تلفزيونات", en: "Televisions" },
    group: { ar: "الترفيه", en: "Entertainment" },
    image: "/products/tv.jpg",
  },
  {
    id: "audio",
    slug: "audio",
    name: { ar: "صوتيات وسماعات", en: "Audio & Headphones" },
    group: { ar: "الترفيه", en: "Entertainment" },
    image: "/products/case.jpg",
  },
  {
    id: "cameras",
    slug: "cameras",
    name: { ar: "كاميرات وتصوير", en: "Cameras" },
    group: { ar: "الترفيه", en: "Entertainment" },
    image: "/products/phone.jpg",
  },
  {
    id: "gaming",
    slug: "gaming",
    name: { ar: "ألعاب وأجهزة ألعاب", en: "Gaming" },
    group: { ar: "الترفيه", en: "Entertainment" },
    image: "/products/tablet.jpg",
  },
  {
    id: "refrigerators",
    slug: "refrigerators",
    name: { ar: "ثلاجات", en: "Refrigerators" },
    group: { ar: "الأجهزة المنزلية", en: "Home Appliances" },
    image: "/products/fridge.jpg",
  },
  {
    id: "washers",
    slug: "washers",
    name: { ar: "غسالات ومجففات", en: "Washers and Dryers" },
    group: { ar: "الأجهزة المنزلية", en: "Home Appliances" },
    image: "/products/washer.jpg",
  },
  {
    id: "kitchen",
    slug: "kitchen",
    name: { ar: "أجهزة المطبخ", en: "Kitchen Appliances" },
    group: { ar: "الأجهزة المنزلية", en: "Home Appliances" },
    image: "/products/dishwasher.jpg",
  },
  {
    id: "vacuum",
    slug: "vacuum",
    name: { ar: "مكانس كهربائية", en: "Vacuum Cleaners" },
    group: { ar: "الأجهزة المنزلية", en: "Home Appliances" },
    image: "/products/washer.jpg",
  },
  {
    id: "ac",
    slug: "ac",
    name: { ar: "مكيفات", en: "Air Conditioners" },
    group: { ar: "الأجهزة المنزلية", en: "Home Appliances" },
    image: "/products/fridge.jpg",
  },
  {
    id: "heaters",
    slug: "heaters",
    name: { ar: "سخانات ومدافئ", en: "Heaters" },
    group: { ar: "الأجهزة المنزلية", en: "Home Appliances" },
    image: "/products/fridge.jpg",
  },
  {
    id: "small-appliances",
    slug: "small-appliances",
    name: { ar: "أجهزة منزلية صغيرة", en: "Small Appliances" },
    group: { ar: "الأجهزة المنزلية", en: "Home Appliances" },
    image: "/products/dishwasher.jpg",
  },
  {
    id: "accessories",
    slug: "accessories",
    name: { ar: "إكسسوارات", en: "Accessories" },
    group: { ar: "ملحقات", en: "Accessories" },
    image: "/products/cable.jpg",
  },
];

export function getCategory(id: CategoryId) {
  return categories.find((category) => category.id === id);
}

export function isCategoryId(value: string): value is CategoryId {
  return categories.some((category) => category.id === value);
}

export function categoryGroups() {
  const map = new Map<string, { group: Category["group"]; items: Category[] }>();
  for (const category of categories) {
    const key = category.group.en;
    const current = map.get(key) ?? { group: category.group, items: [] };
    current.items.push(category);
    map.set(key, current);
  }
  return [...map.values()];
}
