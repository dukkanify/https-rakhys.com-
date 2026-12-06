import { categories } from "@/data/categories";
import { stores } from "@/data/stores";
import type { CategoryId, LocalizedString, Offer, Product } from "@/types";

const images: Record<CategoryId, string> = {
  smartphones: "/products/phone.jpg",
  tablets: "/products/tablet.jpg",
  wearables: "/products/phone.jpg",
  laptops: "/products/laptop.jpg",
  desktops: "/products/laptop.jpg",
  storage: "/products/case.jpg",
  networking: "/products/cable.jpg",
  printers: "/products/laptop.jpg",
  tvs: "/products/tv.jpg",
  audio: "/products/case.jpg",
  cameras: "/products/phone.jpg",
  gaming: "/products/tablet.jpg",
  refrigerators: "/products/fridge.jpg",
  washers: "/products/washer.jpg",
  kitchen: "/products/dishwasher.jpg",
  vacuum: "/products/washer.jpg",
  ac: "/products/fridge.jpg",
  heaters: "/products/fridge.jpg",
  "small-appliances": "/products/dishwasher.jpg",
  accessories: "/products/cable.jpg",
};

type Variant = {
  brand: string;
  modelAr: string;
  modelEn: string;
  basePrice: number;
  keywords: string[];
  specs?: { label: LocalizedString; value: LocalizedString }[];
};

const catalogBlueprints: Record<CategoryId, Variant[]> = {
  smartphones: [
    { brand: "Apple", modelAr: "آيفون 16 برو", modelEn: "iPhone 16 Pro", basePrice: 4499, keywords: ["iphone", "آيفون", "apple"] },
    { brand: "Apple", modelAr: "آيفون 16", modelEn: "iPhone 16", basePrice: 3699, keywords: ["iphone", "آيفون", "apple"] },
    { brand: "Apple", modelAr: "آيفون 15", modelEn: "iPhone 15", basePrice: 2899, keywords: ["iphone", "آيفون", "apple"] },
    { brand: "Apple", modelAr: "آيفون 14", modelEn: "iPhone 14", basePrice: 2399, keywords: ["iphone", "آيفون", "apple"] },
    { brand: "Samsung", modelAr: "جالكسي S24 الترا", modelEn: "Galaxy S24 Ultra", basePrice: 3999, keywords: ["samsung", "سامسونج", "s24"] },
    { brand: "Samsung", modelAr: "جالكسي S24", modelEn: "Galaxy S24", basePrice: 2999, keywords: ["samsung", "سامسونج", "s24"] },
    { brand: "Samsung", modelAr: "جالكسي A55", modelEn: "Galaxy A55", basePrice: 1499, keywords: ["samsung", "سامسونج", "a55"] },
    { brand: "Samsung", modelAr: "جالكسي A35", modelEn: "Galaxy A35", basePrice: 1199, keywords: ["samsung", "سامسونج", "a35"] },
    { brand: "Xiaomi", modelAr: "ريدمي نوت 13 برو", modelEn: "Redmi Note 13 Pro", basePrice: 1299, keywords: ["xiaomi", "شاومي", "redmi"] },
    { brand: "Xiaomi", modelAr: "بوكو X6", modelEn: "Poco X6", basePrice: 1099, keywords: ["xiaomi", "poco", "بوكو"] },
    { brand: "Huawei", modelAr: "نوفا 12", modelEn: "Nova 12", basePrice: 1599, keywords: ["huawei", "هواوي", "nova"] },
    { brand: "Honor", modelAr: "هونر 700", modelEn: "Honor 700", basePrice: 2582, keywords: ["honor", "هونر"] },
    { brand: "Realme", modelAr: "ريلمي C75", modelEn: "Realme C75", basePrice: 847, keywords: ["realme", "ريلمي"] },
    { brand: "Realme", modelAr: "ريلمي 12 برو", modelEn: "Realme 12 Pro", basePrice: 1399, keywords: ["realme", "ريلمي"] },
    { brand: "Oppo", modelAr: "أوبو Reno 12", modelEn: "Oppo Reno 12", basePrice: 1699, keywords: ["oppo", "أوبو"] },
    { brand: "Vivo", modelAr: "فيفو V30", modelEn: "Vivo V30", basePrice: 1799, keywords: ["vivo", "فيفو"] },
    { brand: "Google", modelAr: "بكسل 8", modelEn: "Pixel 8", basePrice: 2799, keywords: ["google", "pixel", "بكسل"] },
    { brand: "Nothing", modelAr: "ناثنق فون 2", modelEn: "Nothing Phone 2", basePrice: 2199, keywords: ["nothing", "ناثنق"] },
  ],
  tablets: [
    { brand: "Apple", modelAr: "آيباد إير M2", modelEn: "iPad Air M2", basePrice: 2799, keywords: ["ipad", "آيباد"] },
    { brand: "Apple", modelAr: "آيباد برو M4", modelEn: "iPad Pro M4", basePrice: 4499, keywords: ["ipad", "آيباد"] },
    { brand: "Apple", modelAr: "آيباد الجيل العاشر", modelEn: "iPad 10th Gen", basePrice: 1699, keywords: ["ipad", "آيباد"] },
    { brand: "Samsung", modelAr: "جالكسي تاب S9", modelEn: "Galaxy Tab S9", basePrice: 2899, keywords: ["samsung", "tab"] },
    { brand: "Samsung", modelAr: "جالكسي تاب A9", modelEn: "Galaxy Tab A9", basePrice: 799, keywords: ["samsung", "tab"] },
    { brand: "Lenovo", modelAr: "تاب P12", modelEn: "Tab P12", basePrice: 1299, keywords: ["lenovo", "تاب"] },
    { brand: "Huawei", modelAr: "ميت باد 11", modelEn: "MatePad 11", basePrice: 1499, keywords: ["huawei", "matepad"] },
    { brand: "Xiaomi", modelAr: "باد 6", modelEn: "Pad 6", basePrice: 1199, keywords: ["xiaomi", "pad"] },
  ],
  wearables: [
    { brand: "Apple", modelAr: "ساعة أبل Series 10", modelEn: "Apple Watch Series 10", basePrice: 1699, keywords: ["watch", "ساعة", "apple"] },
    { brand: "Apple", modelAr: "ساعة أبل SE", modelEn: "Apple Watch SE", basePrice: 999, keywords: ["watch", "ساعة", "apple"] },
    { brand: "Samsung", modelAr: "ساعة جالكسي 7", modelEn: "Galaxy Watch 7", basePrice: 1299, keywords: ["watch", "samsung"] },
    { brand: "Huawei", modelAr: "واتش GT 4", modelEn: "Watch GT 4", basePrice: 899, keywords: ["watch", "huawei"] },
    { brand: "Xiaomi", modelAr: "باند 8", modelEn: "Band 8", basePrice: 149, keywords: ["band", "xiaomi"] },
    { brand: "Garmin", modelAr: "فينكس 8", modelEn: "Fenix 8", basePrice: 3299, keywords: ["garmin", "fenix"] },
  ],
  laptops: [
    { brand: "Apple", modelAr: "ماك بوك إير M3", modelEn: "MacBook Air M3", basePrice: 4499, keywords: ["macbook", "ماك"] },
    { brand: "Apple", modelAr: "ماك بوك برو 14", modelEn: "MacBook Pro 14", basePrice: 7499, keywords: ["macbook", "ماك"] },
    { brand: "Dell", modelAr: "XPS 14", modelEn: "XPS 14", basePrice: 5999, keywords: ["dell", "xps"] },
    { brand: "HP", modelAr: "Pavilion 15", modelEn: "Pavilion 15", basePrice: 2799, keywords: ["hp", "pavilion"] },
    { brand: "HP", modelAr: "Spectre x360", modelEn: "Spectre x360", basePrice: 5499, keywords: ["hp", "spectre"] },
    { brand: "Lenovo", modelAr: "ثينك باد E14", modelEn: "ThinkPad E14", basePrice: 3299, keywords: ["lenovo", "thinkpad"] },
    { brand: "Lenovo", modelAr: "IdeaPad Slim 5", modelEn: "IdeaPad Slim 5", basePrice: 2499, keywords: ["lenovo", "ideapad"] },
    { brand: "ASUS", modelAr: "Vivobook 15", modelEn: "Vivobook 15", basePrice: 2299, keywords: ["asus", "vivobook"] },
    { brand: "ASUS", modelAr: "Zenbook 14", modelEn: "Zenbook 14", basePrice: 3999, keywords: ["asus", "zenbook"] },
    { brand: "Acer", modelAr: "Swift Go 14", modelEn: "Swift Go 14", basePrice: 3199, keywords: ["acer", "swift"] },
    { brand: "Microsoft", modelAr: "سيرفس لابتوب 7", modelEn: "Surface Laptop 7", basePrice: 4999, keywords: ["surface", "microsoft"] },
  ],
  desktops: [
    { brand: "Apple", modelAr: "آيمالك M3", modelEn: "iMac M3", basePrice: 5999, keywords: ["imac", "apple"] },
    { brand: "Apple", modelAr: "ماك ميني M2", modelEn: "Mac mini M2", basePrice: 2499, keywords: ["mac mini", "apple"] },
    { brand: "HP", modelAr: "Pavilion Desktop", modelEn: "Pavilion Desktop", basePrice: 2799, keywords: ["hp", "desktop"] },
    { brand: "Dell", modelAr: "Inspiron Desktop", modelEn: "Inspiron Desktop", basePrice: 2599, keywords: ["dell", "desktop"] },
    { brand: "Lenovo", modelAr: "IdeaCentre", modelEn: "IdeaCentre", basePrice: 2399, keywords: ["lenovo", "desktop"] },
    { brand: "ASUS", modelAr: "ExpertCenter", modelEn: "ExpertCenter", basePrice: 2899, keywords: ["asus", "desktop"] },
  ],
  storage: [
    { brand: "Samsung", modelAr: "SSD 990 Pro 1TB", modelEn: "SSD 990 Pro 1TB", basePrice: 499, keywords: ["ssd", "samsung"] },
    { brand: "Samsung", modelAr: "T7 Shield 2TB", modelEn: "T7 Shield 2TB", basePrice: 699, keywords: ["ssd", "samsung"] },
    { brand: "WD", modelAr: "Black SN850X 1TB", modelEn: "Black SN850X 1TB", basePrice: 459, keywords: ["ssd", "wd"] },
    { brand: "SanDisk", modelAr: "Extreme Portable 1TB", modelEn: "Extreme Portable 1TB", basePrice: 389, keywords: ["ssd", "sandisk"] },
    { brand: "Seagate", modelAr: "Expansion 4TB", modelEn: "Expansion 4TB", basePrice: 349, keywords: ["hdd", "seagate"] },
    { brand: "Kingston", modelAr: "NV2 1TB", modelEn: "NV2 1TB", basePrice: 289, keywords: ["ssd", "kingston"] },
  ],
  networking: [
    { brand: "TP-Link", modelAr: "راوتر AX1800", modelEn: "AX1800 Router", basePrice: 249, keywords: ["router", "tp-link"] },
    { brand: "TP-Link", modelAr: "Deco X50", modelEn: "Deco X50", basePrice: 799, keywords: ["mesh", "tp-link"] },
    { brand: "ASUS", modelAr: "RT-AX86U", modelEn: "RT-AX86U", basePrice: 999, keywords: ["router", "asus"] },
    { brand: "Huawei", modelAr: "راوتر AX3", modelEn: "AX3 Router", basePrice: 299, keywords: ["router", "huawei"] },
    { brand: "D-Link", modelAr: "DIR-X1860", modelEn: "DIR-X1860", basePrice: 349, keywords: ["router", "d-link"] },
  ],
  printers: [
    { brand: "HP", modelAr: "LaserJet MFP", modelEn: "LaserJet MFP", basePrice: 899, keywords: ["printer", "hp"] },
    { brand: "HP", modelAr: "DeskJet 2720", modelEn: "DeskJet 2720", basePrice: 299, keywords: ["printer", "hp"] },
    { brand: "Epson", modelAr: "EcoTank L3250", modelEn: "EcoTank L3250", basePrice: 799, keywords: ["printer", "epson"] },
    { brand: "Canon", modelAr: "PIXMA G3420", modelEn: "PIXMA G3420", basePrice: 699, keywords: ["printer", "canon"] },
    { brand: "Brother", modelAr: "DCP-L2640DW", modelEn: "DCP-L2640DW", basePrice: 949, keywords: ["printer", "brother"] },
  ],
  tvs: [
    { brand: "Samsung", modelAr: "تلفزيون 55 Crystal UHD", modelEn: "55 Crystal UHD TV", basePrice: 1899, keywords: ["tv", "تلفزيون", "samsung"] },
    { brand: "Samsung", modelAr: "تلفزيون 65 QLED", modelEn: "65 QLED TV", basePrice: 3999, keywords: ["tv", "qled", "samsung"] },
    { brand: "LG", modelAr: "تلفزيون 55 OLED", modelEn: "55 OLED TV", basePrice: 4499, keywords: ["tv", "oled", "lg"] },
    { brand: "LG", modelAr: "تلفزيون 50 NanoCell", modelEn: "50 NanoCell TV", basePrice: 2299, keywords: ["tv", "lg"] },
    { brand: "Sony", modelAr: "تلفزيون 55 Bravia", modelEn: "55 Bravia TV", basePrice: 3799, keywords: ["tv", "sony"] },
    { brand: "TCL", modelAr: "تلفزيون 55 QLED", modelEn: "55 QLED TV", basePrice: 1699, keywords: ["tv", "tcl"] },
    { brand: "Hisense", modelAr: "تلفزيون 65 ULED", modelEn: "65 ULED TV", basePrice: 2499, keywords: ["tv", "hisense"] },
  ],
  audio: [
    { brand: "Sony", modelAr: "WH-1000XM5", modelEn: "WH-1000XM5", basePrice: 1299, keywords: ["headphones", "sony"] },
    { brand: "Apple", modelAr: "إيربودز برو 2", modelEn: "AirPods Pro 2", basePrice: 999, keywords: ["airpods", "apple"] },
    { brand: "Apple", modelAr: "إيربودز 4", modelEn: "AirPods 4", basePrice: 699, keywords: ["airpods", "apple"] },
    { brand: "Samsung", modelAr: "Buds3 Pro", modelEn: "Buds3 Pro", basePrice: 799, keywords: ["buds", "samsung"] },
    { brand: "JBL", modelAr: "Flip 6", modelEn: "Flip 6", basePrice: 399, keywords: ["speaker", "jbl"] },
    { brand: "Bose", modelAr: "QuietComfort Ultra", modelEn: "QuietComfort Ultra", basePrice: 1499, keywords: ["bose", "headphones"] },
    { brand: "Anker", modelAr: "Soundcore Liberty 4", modelEn: "Soundcore Liberty 4", basePrice: 349, keywords: ["anker", "earbuds"] },
  ],
  cameras: [
    { brand: "Canon", modelAr: "EOS R50", modelEn: "EOS R50", basePrice: 3299, keywords: ["camera", "canon"] },
    { brand: "Sony", modelAr: "Alpha ZV-E10", modelEn: "Alpha ZV-E10", basePrice: 3499, keywords: ["camera", "sony"] },
    { brand: "GoPro", modelAr: "Hero 12", modelEn: "Hero 12", basePrice: 1699, keywords: ["gopro", "camera"] },
    { brand: "DJI", modelAr: "Osmo Pocket 3", modelEn: "Osmo Pocket 3", basePrice: 2199, keywords: ["dji", "camera"] },
    { brand: "Nikon", modelAr: "Z30", modelEn: "Z30", basePrice: 2999, keywords: ["nikon", "camera"] },
  ],
  gaming: [
    { brand: "Sony", modelAr: "بلايستيشن 5", modelEn: "PlayStation 5", basePrice: 1999, keywords: ["ps5", "playstation"] },
    { brand: "Microsoft", modelAr: "إكس بوكس سيريس X", modelEn: "Xbox Series X", basePrice: 1899, keywords: ["xbox", "microsoft"] },
    { brand: "Nintendo", modelAr: "سويتش OLED", modelEn: "Switch OLED", basePrice: 1499, keywords: ["nintendo", "switch"] },
    { brand: "ASUS", modelAr: "ROG Ally", modelEn: "ROG Ally", basePrice: 2799, keywords: ["rog", "asus", "gaming"] },
    { brand: "Logitech", modelAr: "G Pro X Superlight", modelEn: "G Pro X Superlight", basePrice: 499, keywords: ["logitech", "mouse"] },
    { brand: "Razer", modelAr: "BlackWidow V4", modelEn: "BlackWidow V4", basePrice: 699, keywords: ["razer", "keyboard"] },
  ],
  refrigerators: [
    { brand: "LG", modelAr: "ثلاجة إنفيرتر 516 لتر", modelEn: "Inverter Fridge 516L", basePrice: 3299, keywords: ["fridge", "ثلاجة", "lg"] },
    { brand: "Samsung", modelAr: "ثلاجة بابين 450 لتر", modelEn: "2-Door Fridge 450L", basePrice: 2999, keywords: ["fridge", "samsung"] },
    { brand: "Bosch", modelAr: "ثلاجة 480 لتر", modelEn: "Fridge 480L", basePrice: 3799, keywords: ["fridge", "bosch"] },
    { brand: "Haier", modelAr: "ثلاجة 380 لتر", modelEn: "Fridge 380L", basePrice: 2199, keywords: ["fridge", "haier"] },
    { brand: "Hisense", modelAr: "ثلاجة 520 لتر", modelEn: "Fridge 520L", basePrice: 2499, keywords: ["fridge", "hisense"] },
    { brand: "Toshiba", modelAr: "ثلاجة 410 لتر", modelEn: "Fridge 410L", basePrice: 2399, keywords: ["fridge", "toshiba"] },
  ],
  washers: [
    { brand: "Samsung", modelAr: "غسالة أمامية 9 كجم", modelEn: "Front Load Washer 9kg", basePrice: 1699, keywords: ["washer", "غسالة", "samsung"] },
    { brand: "LG", modelAr: "غسالة أمامية 10 كجم", modelEn: "Front Load Washer 10kg", basePrice: 2199, keywords: ["washer", "lg"] },
    { brand: "Bosch", modelAr: "غسالة 8 كجم", modelEn: "Washer 8kg", basePrice: 2499, keywords: ["washer", "bosch"] },
    { brand: "Bekoor", modelAr: "غسالة 7 كجم", modelEn: "Washer 7kg", basePrice: 1299, keywords: ["washer", "beko"] },
    { brand: "Toshiba", modelAr: "غسالة فوقية 12 كجم", modelEn: "Top Load Washer 12kg", basePrice: 1499, keywords: ["washer", "toshiba"] },
  ],
  kitchen: [
    { brand: "Midea", modelAr: "غسالة صحون 12 مكان", modelEn: "Dishwasher 12 Place", basePrice: 999, keywords: ["dishwasher", "ميديا", "midea"] },
    { brand: "Bosch", modelAr: "غسالة صحون 13 مكان", modelEn: "Dishwasher 13 Place", basePrice: 2799, keywords: ["dishwasher", "bosch"] },
    { brand: "Samsung", modelAr: "فرن ميكروويف 32 لتر", modelEn: "Microwave 32L", basePrice: 499, keywords: ["microwave", "samsung"] },
    { brand: "LG", modelAr: "فرن كهربائي", modelEn: "Electric Oven", basePrice: 1899, keywords: ["oven", "lg"] },
    { brand: "Philips", modelAr: "قلاية هوائية XXL", modelEn: "Airfryer XXL", basePrice: 699, keywords: ["airfryer", "philips"] },
    { brand: "Kenwood", modelAr: "محضرة طعام", modelEn: "Food Processor", basePrice: 899, keywords: ["kenwood", "kitchen"] },
  ],
  vacuum: [
    { brand: "Dyson", modelAr: "V15 Detect", modelEn: "V15 Detect", basePrice: 2499, keywords: ["dyson", "vacuum"] },
    { brand: "Xiaomi", modelAr: "Robot Vacuum S10", modelEn: "Robot Vacuum S10", basePrice: 1299, keywords: ["xiaomi", "robot"] },
    { brand: "Shark", modelAr: "Stratos", modelEn: "Stratos", basePrice: 999, keywords: ["shark", "vacuum"] },
    { brand: "Samsung", modelAr: "Jet 75", modelEn: "Jet 75", basePrice: 1499, keywords: ["samsung", "vacuum"] },
    { brand: "Roborock", modelAr: "S8 Pro Ultra", modelEn: "S8 Pro Ultra", basePrice: 3299, keywords: ["roborock", "vacuum"] },
  ],
  ac: [
    { brand: "LG", modelAr: "مكيف سبليت 18000", modelEn: "Split AC 18000", basePrice: 2499, keywords: ["ac", "مكيف", "lg"] },
    { brand: "Samsung", modelAr: "مكيف سبليت 24000", modelEn: "Split AC 24000", basePrice: 3199, keywords: ["ac", "samsung"] },
    { brand: "Gree", modelAr: "مكيف سبليت 12000", modelEn: "Split AC 12000", basePrice: 1699, keywords: ["ac", "gree"] },
    { brand: "Midea", modelAr: "مكيف سبليت 18000", modelEn: "Split AC 18000", basePrice: 1899, keywords: ["ac", "midea"] },
    { brand: "Carrier", modelAr: "مكيف سبليت 22000", modelEn: "Split AC 22000", basePrice: 2799, keywords: ["ac", "carrier"] },
  ],
  heaters: [
    { brand: "Dyson", modelAr: "Pure Hot+Cool", modelEn: "Pure Hot+Cool", basePrice: 2299, keywords: ["heater", "dyson"] },
    { brand: "DeLonghi", modelAr: "دفاية زيتية", modelEn: "Oil Heater", basePrice: 499, keywords: ["heater", "delonghi"] },
    { brand: "Black+Decker", modelAr: "دفاية سيراميك", modelEn: "Ceramic Heater", basePrice: 249, keywords: ["heater", "black+decker"] },
    { brand: "Midea", modelAr: "سخان ماء 50 لتر", modelEn: "Water Heater 50L", basePrice: 699, keywords: ["heater", "midea"] },
  ],
  "small-appliances": [
    { brand: "Nespresso", modelAr: "آلة قهوة Vertuo", modelEn: "Vertuo Coffee Maker", basePrice: 799, keywords: ["coffee", "nespresso"] },
    { brand: "Philips", modelAr: "مكواة بخار", modelEn: "Steam Iron", basePrice: 249, keywords: ["iron", "philips"] },
    { brand: "Braun", modelAr: "خلاط يدوي", modelEn: "Hand Blender", basePrice: 299, keywords: ["blender", "braun"] },
    { brand: "Tefal", modelAr: "مطحنة قهوة", modelEn: "Coffee Grinder", basePrice: 199, keywords: ["tefal", "coffee"] },
    { brand: "Kenwood", modelAr: "عجانة", modelEn: "Stand Mixer", basePrice: 1299, keywords: ["kenwood", "mixer"] },
    { brand: "Bosch", modelAr: "محمصة خبز", modelEn: "Toaster", basePrice: 249, keywords: ["toaster", "bosch"] },
  ],
  accessories: [
    { brand: "Anker", modelAr: "شاحن 65 واط", modelEn: "65W Charger", basePrice: 149, keywords: ["charger", "anker", "شاحن"] },
    { brand: "Anker", modelAr: "باور بانك 20000", modelEn: "Power Bank 20000", basePrice: 199, keywords: ["powerbank", "anker"] },
    { brand: "Baseus", modelAr: "كابل USB-C", modelEn: "USB-C Cable", basePrice: 49, keywords: ["cable", "كابل"] },
    { brand: "Spigen", modelAr: "جراب آيفون 16", modelEn: "iPhone 16 Case", basePrice: 89, keywords: ["case", "جراب", "iphone"] },
    { brand: "Belkin", modelAr: "حامل MagSafe", modelEn: "MagSafe Stand", basePrice: 179, keywords: ["magsafe", "belkin"] },
    { brand: "E-one", modelAr: "كابل آيفون 1.8م", modelEn: "iPhone Cable 1.8m", basePrice: 70, keywords: ["cable", "كابل", "iphone"] },
    { brand: "Ugreen", modelAr: "محول HDMI", modelEn: "HDMI Adapter", basePrice: 99, keywords: ["hdmi", "ugreen"] },
    { brand: "Logitech", modelAr: "ماوس MX Master 3S", modelEn: "MX Master 3S Mouse", basePrice: 449, keywords: ["mouse", "logitech"] },
  ],
};

const colors = [
  { ar: "أسود", en: "Black" },
  { ar: "فضي", en: "Silver" },
  { ar: "أزرق", en: "Blue" },
  { ar: "أبيض", en: "White" },
  { ar: "رمادي", en: "Gray" },
];

const storages = [
  { ar: "128 جيجابايت", en: "128GB" },
  { ar: "256 جيجابايت", en: "256GB" },
  { ar: "512 جيجابايت", en: "512GB" },
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function buildOffers(basePrice: number, seed: number): Offer[] {
  const storePool = stores.map((store) => store.id);
  const count = 2 + (seed % 4);
  const selected = storePool.slice(seed % storePool.length).concat(storePool).slice(0, count);
  return selected.map((storeId, index) => {
    const delta = ((seed + index * 17) % 11) * 0.012;
    const price = Math.round((basePrice * (1 + delta - 0.03 + index * 0.015)) * 100) / 100;
    const originalPrice = Math.round(price * (1.08 + ((seed + index) % 5) * 0.03) * 100) / 100;
    const available = !((seed + index) % 9 === 0 && index === selected.length - 1);
    const store = stores.find((item) => item.id === storeId);
    return {
      storeId,
      price,
      originalPrice,
      available,
      url: `https://www.example.com/${storeId}`,
      title: store
        ? { ar: `عرض ${store.name.ar}`, en: `${store.name.en} offer` }
        : undefined,
    };
  });
}

function createProduct(
  category: CategoryId,
  variant: Variant,
  index: number,
): Product {
  const color = colors[index % colors.length];
  const storage = storages[index % storages.length];
  const useStorage = ["smartphones", "tablets", "laptops", "storage"].includes(category);
  const id = `${category}-${slugify(variant.brand)}-${slugify(variant.modelEn)}-${index + 1}`;
  const nameAr = useStorage
    ? `${variant.modelAr} - ${storage.ar} - ${color.ar}`
    : `${variant.modelAr} - ${color.ar}`;
  const nameEn = useStorage
    ? `${variant.brand} ${variant.modelEn} - ${storage.en} - ${color.en}`
    : `${variant.brand} ${variant.modelEn} - ${color.en}`;
  const basePrice = Math.round(variant.basePrice * (1 + (index % 3) * 0.08));
  const offers = buildOffers(basePrice, index + variant.basePrice);

  return {
    id,
    slug: slugify(`${variant.brand}-${variant.modelEn}-${color.en}-${index + 1}-${category}`),
    name: { ar: nameAr, en: nameEn },
    category,
    brand: variant.brand,
    image: images[category],
    summary: {
      ar: `${variant.modelAr} من ${variant.brand} ضمن قسم ${categories.find((c) => c.id === category)?.name.ar}.`,
      en: `${variant.brand} ${variant.modelEn} in the ${categories.find((c) => c.id === category)?.name.en} category.`,
    },
    specs: [
      ...(useStorage
        ? [{ label: { ar: "السعة", en: "Storage" }, value: storage }]
        : []),
      { label: { ar: "اللون", en: "Color" }, value: color },
      { label: { ar: "العلامة", en: "Brand" }, value: { ar: variant.brand, en: variant.brand } },
      ...(variant.specs ?? []),
    ],
    offers,
    keywords: [...variant.keywords, category, variant.brand.toLowerCase(), color.en.toLowerCase()],
    featured: index < 2,
    bestOffer: index % 4 === 0,
  };
}

export function buildCatalog(): Product[] {
  const products: Product[] = [];
  for (const category of categories) {
    const variants = catalogBlueprints[category.id] ?? [];
    // Generate multiple SKUs per variant so every category has a full shelf.
    const copies = category.id === "smartphones" ? 3 : category.id === "accessories" ? 3 : 2;
    variants.forEach((variant, variantIndex) => {
      for (let copy = 0; copy < copies; copy += 1) {
        products.push(createProduct(category.id, variant, variantIndex * copies + copy));
      }
    });
  }
  return products;
}

export function countByCategory(products: Product[]) {
  const counts = Object.fromEntries(categories.map((category) => [category.id, 0])) as Record<
    CategoryId,
    number
  >;
  for (const product of products) {
    counts[product.category] += 1;
  }
  return counts;
}
