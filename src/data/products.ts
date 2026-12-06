import type { Product } from "@/types";

const phone = "/products/phone.jpg";
const phone2 = "/products/phone.jpg";
const iphone = "/products/iphone.jpg";
const tablet = "/products/tablet.jpg";
const laptop = "/products/laptop.jpg";
const tv = "/products/tv.jpg";
const fridge = "/products/fridge.jpg";
const washer = "/products/washer.jpg";
const dishwasher = "/products/dishwasher.jpg";
const cable = "/products/cable.jpg";
const caseImg = "/products/case.jpg";

export const products: Product[] = [
  {
    id: "iphone-16-pro-256-black",
    slug: "apple-iphone-16-pro-256gb-black-titanium",
    name: {
      ar: "آيفون 16 برو - 256 جيجابايت - تيتانيوم أسود",
      en: "Apple iPhone 16 Pro - 256GB - Black Titanium",
    },
    category: "smartphones",
    brand: "Apple",
    image: iphone,
    summary: {
      ar: "آيفون 16 برو بشاشة Super Retina وكاميرا Pro وشريحة A18 Pro.",
      en: "iPhone 16 Pro with Super Retina display, Pro camera system and A18 Pro.",
    },
    specs: [
      { label: { ar: "السعة", en: "Storage" }, value: { ar: "256 جيجابايت", en: "256GB" } },
      { label: { ar: "اللون", en: "Color" }, value: { ar: "تيتانيوم أسود", en: "Black Titanium" } },
      { label: { ar: "الشبكة", en: "Network" }, value: { ar: "5G", en: "5G" } },
    ],
    offers: [
      { storeId: "jarir", price: 4499, originalPrice: 4799, available: true, url: "https://www.jarir.com" },
      { storeId: "extra", price: 4549, originalPrice: 4799, available: true, url: "https://www.extra.com" },
      { storeId: "noon", price: 4599, originalPrice: 4899, available: true, url: "https://www.noon.com" },
      { storeId: "amazon", price: 4629, available: true, url: "https://www.amazon.sa" },
    ],
    keywords: ["iphone", "آيفون", "apple", "ابل", "16 pro", "smartphone"],
    featured: true,
    bestOffer: true,
  },
  {
    id: "iphone-15-128-blue",
    slug: "apple-iphone-15-128gb-blue",
    name: {
      ar: "آيفون 15 - 128 جيجابايت - أزرق",
      en: "Apple iPhone 15 - 128GB - Blue",
    },
    category: "smartphones",
    brand: "Apple",
    image: iphone,
    summary: {
      ar: "آيفون 15 بكاميرا 48 ميجابكسل ومنفذ USB-C.",
      en: "iPhone 15 with 48MP camera and USB-C.",
    },
    specs: [
      { label: { ar: "السعة", en: "Storage" }, value: { ar: "128 جيجابايت", en: "128GB" } },
      { label: { ar: "اللون", en: "Color" }, value: { ar: "أزرق", en: "Blue" } },
    ],
    offers: [
      { storeId: "noon", price: 2899, originalPrice: 3299, available: true, url: "https://www.noon.com" },
      { storeId: "jarir", price: 2949, originalPrice: 3299, available: true, url: "https://www.jarir.com" },
      { storeId: "extra", price: 2999, available: true, url: "https://www.extra.com" },
    ],
    keywords: ["iphone", "آيفون", "apple", "ابل", "15", "smartphone"],
    featured: true,
    bestOffer: true,
  },
  {
    id: "iphone-14-128-midnight",
    slug: "apple-iphone-14-128gb-midnight",
    name: {
      ar: "آيفون 14 - 128 جيجابايت - منتصف الليل",
      en: "Apple iPhone 14 - 128GB - Midnight",
    },
    category: "smartphones",
    brand: "Apple",
    image: phone2,
    summary: {
      ar: "آيفون 14 بشريحة A15 وبطارية تدوم طوال اليوم.",
      en: "iPhone 14 with A15 chip and all-day battery life.",
    },
    specs: [
      { label: { ar: "السعة", en: "Storage" }, value: { ar: "128 جيجابايت", en: "128GB" } },
      { label: { ar: "اللون", en: "Color" }, value: { ar: "منتصف الليل", en: "Midnight" } },
    ],
    offers: [
      { storeId: "amazon", price: 2399, originalPrice: 2799, available: true, url: "https://www.amazon.sa" },
      { storeId: "noon", price: 2449, available: true, url: "https://www.noon.com" },
      { storeId: "jarir", price: 2499, available: true, url: "https://www.jarir.com" },
    ],
    keywords: ["iphone", "آيفون", "apple", "ابل", "14", "smartphone"],
    featured: true,
  },
  {
    id: "samsung-s24-ultra",
    slug: "samsung-galaxy-s24-ultra-256gb-titanium-gray",
    name: {
      ar: "سامسونج جالكسي S24 الترا - 256 جيجابايت - رمادي تيتانيوم",
      en: "Samsung Galaxy S24 Ultra - 256GB - Titanium Gray",
    },
    category: "smartphones",
    brand: "Samsung",
    image: phone,
    summary: {
      ar: "جالكسي S24 الترا بقلم S Pen وكاميرا 200 ميجابكسل.",
      en: "Galaxy S24 Ultra with S Pen and 200MP camera.",
    },
    specs: [
      { label: { ar: "السعة", en: "Storage" }, value: { ar: "256 جيجابايت", en: "256GB" } },
      { label: { ar: "الرام", en: "RAM" }, value: { ar: "12 جيجابايت", en: "12GB" } },
    ],
    offers: [
      { storeId: "extra", price: 3999, originalPrice: 4599, available: true, url: "https://www.extra.com" },
      { storeId: "jarir", price: 4099, originalPrice: 4599, available: true, url: "https://www.jarir.com" },
      { storeId: "noon", price: 4149, available: true, url: "https://www.noon.com" },
      { storeId: "amazon", price: 4199, available: true, url: "https://www.amazon.sa" },
    ],
    keywords: ["samsung", "سامسونج", "s24", "galaxy", "smartphone"],
    featured: true,
    bestOffer: true,
  },
  {
    id: "realme-c75-purple",
    slug: "realme-c75-128gb-4gb-ram-purple-russian-version",
    name: {
      ar: "ريلمي C75 - 128 جيجابايت - 4 جيجابايت رام - بنفسجي - النسخة الروسية",
      en: "Realme C75 - 128GB - 4GB RAM - Purple - Russian Version",
    },
    category: "smartphones",
    brand: "Realme",
    image: phone,
    summary: {
      ar: "ريلمي C75 بشاشة 90Hz وبطارية كبيرة وشحن سريع.",
      en: "Realme C75 with 90Hz display, large battery and fast charging.",
    },
    specs: [
      { label: { ar: "السعة", en: "Storage" }, value: { ar: "128 جيجابايت", en: "128GB" } },
      { label: { ar: "الرام", en: "RAM" }, value: { ar: "4 جيجابايت", en: "4GB" } },
      { label: { ar: "اللون", en: "Color" }, value: { ar: "بنفسجي", en: "Purple" } },
    ],
    offers: [
      {
        storeId: "aliexpress",
        price: 847.52,
        originalPrice: 1189,
        available: true,
        url: "https://ar.aliexpress.com",
        title: {
          ar: "ريلمي C75 بنفسجي - شحن عالمي",
          en: "Realme C75 Purple - Global shipping",
        },
      },
      { storeId: "noon", price: 899, originalPrice: 1199, available: true, url: "https://www.noon.com" },
      { storeId: "amazon", price: 929, available: true, url: "https://www.amazon.sa" },
    ],
    keywords: ["realme", "ريلمي", "c75", "smartphone"],
    bestOffer: true,
  },
  {
    id: "honor-700-pink",
    slug: "honor-700-5g-256gb-12gb-pink",
    name: {
      ar: "هونر 700 - 5G - 256 جيجابايت - 12 جيجابايت رام - وردي",
      en: "Honor 700 - 5G - 256GB - 12GB RAM - Pink",
    },
    category: "smartphones",
    brand: "Honor",
    image: phone2,
    summary: {
      ar: "هونر 700 بشبكة 5G وتصميم أنيق.",
      en: "Honor 700 with 5G connectivity and a sleek design.",
    },
    specs: [
      { label: { ar: "السعة", en: "Storage" }, value: { ar: "256 جيجابايت", en: "256GB" } },
      { label: { ar: "اللون", en: "Color" }, value: { ar: "وردي", en: "Pink" } },
    ],
    offers: [
      { storeId: "noon", price: 2582.09, originalPrice: 3237.19, available: true, url: "https://www.noon.com" },
      { storeId: "extra", price: 2699, available: true, url: "https://www.extra.com" },
    ],
    keywords: ["honor", "هونر", "700", "smartphone"],
    featured: true,
  },
  {
    id: "ipad-air-m2",
    slug: "apple-ipad-air-m2-128gb-blue",
    name: {
      ar: "آيباد إير M2 - 128 جيجابايت - أزرق",
      en: "Apple iPad Air M2 - 128GB - Blue",
    },
    category: "tablets",
    brand: "Apple",
    image: tablet,
    summary: {
      ar: "آيباد إير بشريحة M2 وشاشة Liquid Retina.",
      en: "iPad Air with M2 chip and Liquid Retina display.",
    },
    specs: [
      { label: { ar: "السعة", en: "Storage" }, value: { ar: "128 جيجابايت", en: "128GB" } },
    ],
    offers: [
      { storeId: "jarir", price: 2799, originalPrice: 2999, available: true, url: "https://www.jarir.com" },
      { storeId: "extra", price: 2849, available: true, url: "https://www.extra.com" },
      { storeId: "noon", price: 2899, available: true, url: "https://www.noon.com" },
    ],
    keywords: ["ipad", "آيباد", "tablet", "apple"],
    featured: true,
  },
  {
    id: "macbook-air-m3",
    slug: "apple-macbook-air-m3-13-256gb-midnight",
    name: {
      ar: "ماك بوك إير M3‏ 13 إنش - 256 جيجابايت - منتصف الليل",
      en: "Apple MacBook Air M3 13-inch - 256GB - Midnight",
    },
    category: "laptops",
    brand: "Apple",
    image: laptop,
    summary: {
      ar: "ماك بوك إير خفيف مع شريحة M3 وعمر بطارية طويل.",
      en: "Lightweight MacBook Air with M3 chip and long battery life.",
    },
    specs: [
      { label: { ar: "الحجم", en: "Size" }, value: { ar: "13 إنش", en: "13-inch" } },
      { label: { ar: "السعة", en: "Storage" }, value: { ar: "256 جيجابايت", en: "256GB" } },
    ],
    offers: [
      { storeId: "jarir", price: 4499, originalPrice: 4999, available: true, url: "https://www.jarir.com" },
      { storeId: "amazon", price: 4549, available: true, url: "https://www.amazon.sa" },
      { storeId: "extra", price: 4599, available: true, url: "https://www.extra.com" },
    ],
    keywords: ["macbook", "ماك", "laptop", "apple"],
    featured: true,
    bestOffer: true,
  },
  {
    id: "samsung-tv-55",
    slug: "samsung-55-crystal-uhd-4k-smart-tv",
    name: {
      ar: "سامسونج تلفزيون 55 إنش Crystal UHD 4K ذكي",
      en: "Samsung 55-inch Crystal UHD 4K Smart TV",
    },
    category: "tvs",
    brand: "Samsung",
    image: tv,
    summary: {
      ar: "تلفزيون سامسونج 4K مع نظام Tizen الذكي.",
      en: "Samsung 4K TV with Tizen smart OS.",
    },
    specs: [
      { label: { ar: "الحجم", en: "Size" }, value: { ar: "55 إنش", en: "55-inch" } },
      { label: { ar: "الدقة", en: "Resolution" }, value: { ar: "4K", en: "4K" } },
    ],
    offers: [
      { storeId: "extra", price: 1899, originalPrice: 2499, available: true, url: "https://www.extra.com" },
      { storeId: "carrefour", price: 1949, available: true, url: "https://www.carrefourksa.com" },
      { storeId: "noon", price: 1999, available: true, url: "https://www.noon.com" },
      { storeId: "amazon", price: 2049, available: true, url: "https://www.amazon.sa" },
    ],
    keywords: ["tv", "تلفزيون", "samsung", "4k"],
    featured: true,
  },
  {
    id: "lg-fridge",
    slug: "lg-inverter-refrigerator-516l-silver",
    name: {
      ar: "إل جي ثلاجة إنفيرتر 516 لتر - فضي",
      en: "LG Inverter Refrigerator 516L - Silver",
    },
    category: "refrigerators",
    brand: "LG",
    image: fridge,
    summary: {
      ar: "ثلاجة إل جي بسعة كبيرة وتقنية إنفيرتر موفرة للطاقة.",
      en: "LG refrigerator with large capacity and efficient inverter tech.",
    },
    specs: [
      { label: { ar: "السعة", en: "Capacity" }, value: { ar: "516 لتر", en: "516L" } },
    ],
    offers: [
      { storeId: "extra", price: 3299, originalPrice: 3999, available: true, url: "https://www.extra.com" },
      { storeId: "carrefour", price: 3399, available: true, url: "https://www.carrefourksa.com" },
      { storeId: "almanea", price: 3449, available: true, url: "https://www.almanea.sa" },
    ],
    keywords: ["fridge", "ثلاجة", "lg", "refrigerator"],
    featured: true,
  },
  {
    id: "samsung-washer",
    slug: "samsung-front-load-washer-9kg-silver",
    name: {
      ar: "سامسونج غسالة تحميل أمامي 9 كجم - فضي",
      en: "Samsung Front Load Washer 9kg - Silver",
    },
    category: "washers",
    brand: "Samsung",
    image: washer,
    summary: {
      ar: "غسالة سامسونج بتقنية EcoBubble وبرامج متعددة.",
      en: "Samsung washer with EcoBubble and multiple programs.",
    },
    specs: [
      { label: { ar: "السعة", en: "Capacity" }, value: { ar: "9 كجم", en: "9kg" } },
    ],
    offers: [
      { storeId: "extra", price: 1699, originalPrice: 2199, available: true, url: "https://www.extra.com" },
      { storeId: "noon", price: 1749, available: true, url: "https://www.noon.com" },
      { storeId: "carrefour", price: 1799, available: true, url: "https://www.carrefourksa.com" },
    ],
    keywords: ["washer", "غسالة", "samsung"],
    featured: true,
  },
  {
    id: "midea-dishwasher",
    slug: "midea-dishwasher-12-place-settings-7-programs-silver",
    name: {
      ar: "ميديا غسالة صحون 12 مكان - 7 برامج - فضي",
      en: "Midea Dishwasher 12 Place Settings - 7 Programs - Silver",
    },
    category: "kitchen",
    brand: "Midea",
    image: dishwasher,
    summary: {
      ar: "غسالة صحون ميديا بسعة 12 مكان و7 برامج وشاشة رقمية ونصف تحميل.",
      en: "Midea dishwasher with 12 place settings, 7 programs, digital screen and half load.",
    },
    specs: [
      { label: { ar: "السعة", en: "Capacity" }, value: { ar: "12 مكان", en: "12 place settings" } },
      { label: { ar: "البرامج", en: "Programs" }, value: { ar: "7 برامج", en: "7 programs" } },
      { label: { ar: "اللون", en: "Color" }, value: { ar: "فضي", en: "Silver" } },
    ],
    offers: [
      { storeId: "extra", price: 540, originalPrice: 999, available: false, url: "https://www.extra.com" },
      { storeId: "powertech", price: 999.13, originalPrice: 1736, available: true, url: "https://www.powertech.sa" },
      { storeId: "noon", price: 1049, originalPrice: 1599, available: true, url: "https://www.noon.com" },
      { storeId: "amazon", price: 1099, available: true, url: "https://www.amazon.sa" },
      { storeId: "carrefour", price: 1149, available: true, url: "https://www.carrefourksa.com" },
      { storeId: "almanea", price: 1199, available: true, url: "https://www.almanea.sa" },
      { storeId: "onoff", price: 1249, available: true, url: "https://www.onoff.sa" },
      { storeId: "mahally", price: 1299, available: true, url: "https://www.mahally.com" },
      { storeId: "mzeed", price: 1349, available: true, url: "https://www.mzeed.com" },
      { storeId: "jarir", price: 1399, available: true, url: "https://www.jarir.com" },
      { storeId: "ebay", price: 1449, available: true, url: "https://www.ebay.com" },
      { storeId: "aliexpress", price: 899, available: false, url: "https://ar.aliexpress.com" },
    ],
    keywords: ["dishwasher", "غسالة صحون", "midea", "ميديا", "kitchen"],
    featured: true,
    bestOffer: true,
  },
  {
    id: "iphone-cable",
    slug: "e-one-iphone-cable-1-8m-white",
    name: {
      ar: "كابل آيفون E-one معتمد 1.8 متر - أبيض",
      en: "E-one Certified iPhone Cable 1.8m - White",
    },
    category: "accessories",
    brand: "E-one",
    image: cable,
    summary: {
      ar: "كابل شحن ونقل بيانات معتمد لأجهزة آيفون.",
      en: "Certified charging and data cable for iPhone devices.",
    },
    specs: [
      { label: { ar: "الطول", en: "Length" }, value: { ar: "1.8 متر", en: "1.8m" } },
    ],
    offers: [
      { storeId: "noon", price: 70, originalPrice: 120, available: true, url: "https://www.noon.com" },
      { storeId: "amazon", price: 75, available: true, url: "https://www.amazon.sa" },
    ],
    keywords: ["iphone cable", "كابل آيفون", "accessory", "سلك"],
  },
  {
    id: "iphone-case",
    slug: "clear-iphone-16-case",
    name: {
      ar: "جراب شفاف لآيفون 16",
      en: "Clear Case for iPhone 16",
    },
    category: "accessories",
    brand: "Generic",
    image: caseImg,
    summary: {
      ar: "جراب شفاف يحمي آيفون 16 دون إخفاء التصميم.",
      en: "Clear protective case for iPhone 16.",
    },
    specs: [
      { label: { ar: "التوافق", en: "Compatibility" }, value: { ar: "آيفون 16", en: "iPhone 16" } },
    ],
    offers: [
      { storeId: "amazon", price: 49, originalPrice: 89, available: true, url: "https://www.amazon.sa" },
      { storeId: "noon", price: 55, available: true, url: "https://www.noon.com" },
    ],
    keywords: ["iphone case", "جراب آيفون", "accessory"],
  },
  {
    id: "iphone-battery-pack",
    slug: "iphone-xr-replacement-battery",
    name: {
      ar: "بطارية بديلة لآيفون XR",
      en: "Replacement Battery for iPhone XR",
    },
    category: "accessories",
    brand: "Generic",
    image: caseImg,
    summary: {
      ar: "بطارية بديلة متوافقة مع آيفون XR.",
      en: "Compatible replacement battery for iPhone XR.",
    },
    specs: [
      { label: { ar: "التوافق", en: "Compatibility" }, value: { ar: "آيفون XR", en: "iPhone XR" } },
    ],
    offers: [
      { storeId: "aliexpress", price: 54.6, originalPrice: 149, available: true, url: "https://ar.aliexpress.com" },
    ],
    keywords: ["iphone battery", "بطارية آيفون", "accessory"],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}
