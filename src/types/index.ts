export type Locale = "ar" | "en";

export type CategoryId =
  | "smartphones"
  | "tablets"
  | "laptops"
  | "tvs"
  | "refrigerators"
  | "washers"
  | "kitchen"
  | "accessories";

export interface LocalizedString {
  ar: string;
  en: string;
}

export interface Store {
  id: string;
  name: LocalizedString;
  productCount: number;
  color: string;
  initial: string;
}

export interface Offer {
  storeId: string;
  price: number;
  originalPrice?: number;
  available: boolean;
  url: string;
  title?: LocalizedString;
}

export interface Product {
  id: string;
  slug: string;
  name: LocalizedString;
  category: CategoryId;
  brand: string;
  image: string;
  images?: string[];
  summary: LocalizedString;
  specs: { label: LocalizedString; value: LocalizedString }[];
  offers: Offer[];
  keywords: string[];
  featured?: boolean;
  bestOffer?: boolean;
}
