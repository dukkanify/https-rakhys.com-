import type { Store } from "@/types";

export const stores: Store[] = [
  { id: "noon", name: { ar: "نون", en: "Noon" }, productCount: 55373, color: "#f3e018", initial: "ن" },
  { id: "amazon", name: { ar: "أمازون", en: "Amazon" }, productCount: 41784, color: "#ff9900", initial: "A" },
  { id: "ebay", name: { ar: "إيباي", en: "eBay" }, productCount: 39260, color: "#e53238", initial: "e" },
  { id: "extra", name: { ar: "اكسترا", en: "Extra" }, productCount: 16386, color: "#e30613", initial: "E" },
  { id: "jarir", name: { ar: "جرير", en: "Jarir" }, productCount: 11486, color: "#0066b3", initial: "ج" },
  { id: "carrefour", name: { ar: "كارفور", en: "Carrefour" }, productCount: 8129, color: "#004e9b", initial: "C" },
  { id: "aliexpress", name: { ar: "علي اكسبرس", en: "AliExpress" }, productCount: 7957, color: "#ff4747", initial: "ع" },
  { id: "mahally", name: { ar: "محلي", en: "Mahally" }, productCount: 6845, color: "#2ade00", initial: "م" },
  { id: "mzeed", name: { ar: "مزيد", en: "Mzeed" }, productCount: 6032, color: "#0ea5e9", initial: "ز" },
  { id: "onoff", name: { ar: "اون اوف", en: "ON OFF" }, productCount: 4240, color: "#111111", initial: "O" },
  { id: "almanea", name: { ar: "المنيع", en: "Almanea" }, productCount: 3977, color: "#16a34a", initial: "ا" },
  { id: "powertech", name: { ar: "بور تك", en: "Power Tech" }, productCount: 1944, color: "#2563eb", initial: "P" },
];

export function getStore(id: string) {
  return stores.find((store) => store.id === id);
}
