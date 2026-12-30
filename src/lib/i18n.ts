import type { Locale, LocalizedString } from "@/types";

export const locales: Locale[] = ["ar", "en"];
export const defaultLocale: Locale = "ar";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function t(value: LocalizedString, locale: Locale) {
  return value[locale];
}

export function dir(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr";
}

export const messages = {
  ar: {
    siteName: "راخص",
    tagline: "أذكى تطبيق لمقارنة أسعار الإلكترونيات في السعودية",
    searchPlaceholder: "ابحث عن المنتجات",
    signIn: "تسجيل الدخول / الحساب",
    departments: "الأقسام",
    stores: "المتاجر",
    intelligence: "ذكاء راخص",
    bestOffers: "أفضل العروض",
    compare: "قارن",
    fromStores: (count: number) => {
      if (count === 1) return "من 1 متجر";
      if (count === 2) return "من متجرين";
      if (count >= 3 && count <= 10) return `من ${count} متاجر`;
      return `من ${count} متجرًا`;
    },
    prices: "الأسعار",
    priceHistory: "تاريخ الأسعار",
    description: "الوصف",
    specifications: "المواصفات",
    availableNow: "المتوفر حالياً",
    bestPrice: "أفضل سعر",
    unavailable: "غير متوفر",
    startsFrom: "الأسعار تبدأ من",
    upTo: "وتصل إلى",
    products: "قائمة المنتجات",
    showing: (from: number, to: number, total: number) =>
      `عرض ${from} إلى ${to} من ${total} نتيجة`,
    sortBy: "ترتيب حسب",
    mostRelevant: "الأكثر صلة",
    lowestPrice: "الأقل سعراً",
    mostStores: "عدد المتاجر",
    noFilters: "لا توجد تصفيات مفعلة",
    clearFilters: "مسح الفلاتر",
    price: "السعر",
    apply: "تطبيق",
    downloadTitle: "احصل على التطبيق",
    downloadHint: "يرجى فتح هذا الرابط على جهازك المحمول لتحميل التطبيق.",
    about: "من نحن",
    faq: "الأسئلة الشائعة",
    contact: "تواصل معنا",
    privacy: "سياسة الخصوصية",
    terms: "الشروط والأحكام",
    getInfo: "احصل على المعلومات",
    customerSupport: "دعم العملاء",
    shopWithUs: "تسوق معنا",
    offers: "العروض والخصومات",
    getApp: "حمل التطبيق",
    footerBlurb:
      "راخص | أذكى تطبيق لمقارنة أسعار الإلكترونيات في السعودية من مكان واحد، تتبع تغير الأسعار واكتشف أفضل العروض الحقيقية عبر أشهر المتاجر: أمازون، نون، جرير، وإكسترا ووفر في كل عملية شراء.",
    company:
      "شركة العقل المترابط لتقنية المعلومات. س. ت. 1009120875 | الرقم الضريبي 312608456100003",
    rashed: "راشد",
    rashedHello: "مرحباً، كيف يمكنني مساعدتك؟",
    home: "الرئيسية",
    viewStore: "عرض المتجر",
    noResults: "لا توجد نتائج",
    contactTitle: "كيف يمكننا مساعدتك؟",
    contactHint: "املأ النموذج وسيتواصل معك فريقنا.",
    name: "الاسم",
    email: "البريد الإلكتروني",
    mobile: "الجوال (اختياري)",
    message: "الرسالة",
    send: "إرسال",
    allProducts: "كل المنتجات",
    similar: "منتجات مشابهة",
    categoriesPage: "كل الأقسام",
    categoriesHint: "تصفح جميع أقسام الإلكترونيات والأجهزة المنزلية.",
    productsInCategory: "منتج",
    previous: "السابق",
    next: "التالي",
    page: "صفحة",
    browseAll: "عرض الكل",
  },
  en: {
    siteName: "Rakhys",
    tagline: "The smartest app for comparing electronics prices in Saudi Arabia",
    searchPlaceholder: "Search products",
    signIn: "Sign In / Account",
    departments: "Categories",
    stores: "Stores",
    intelligence: "Rakhys Intelligence",
    bestOffers: "Best Offers",
    compare: "Compare",
    fromStores: (count: number) =>
      count === 1 ? "From 1 store" : `From ${count} stores`,

    prices: "Prices",
    priceHistory: "Price History",
    description: "Description",
    specifications: "Specifications",
    availableNow: "Available now",
    bestPrice: "Best price",
    unavailable: "Out of stock",
    startsFrom: "Prices start from",
    upTo: "up to",
    products: "Products",
    showing: (from: number, to: number, total: number) =>
      `Showing ${from} to ${to} of ${total} results`,
    sortBy: "Sort by",
    mostRelevant: "Most relevant",
    lowestPrice: "Lowest price",
    mostStores: "Store count",
    noFilters: "No active filters",
    clearFilters: "Clear filters",
    price: "Price",
    apply: "Apply",
    downloadTitle: "Get the app",
    downloadHint: "Please open this link on your mobile device to download the app.",
    about: "About us",
    faq: "FAQ",
    contact: "Contact us",
    privacy: "Privacy policy",
    terms: "Terms & conditions",
    getInfo: "Information",
    customerSupport: "Customer support",
    shopWithUs: "Shop with us",
    offers: "Offers & discounts",
    getApp: "Get the app",
    footerBlurb:
      "Rakhys | The smartest app for comparing electronics prices in Saudi Arabia from one place. Track price changes and discover real deals across Amazon, Noon, Jarir, Extra and more.",
    company:
      "NexuMind Information Technology Co. CR 1009120875 | VAT 312608456100003",
    rashed: "Rashed",
    rashedHello: "Hello, how can I help you?",
    home: "Home",
    viewStore: "View store",
    noResults: "No results found",
    contactTitle: "How can we help?",
    contactHint: "Fill the form and our team will get back to you.",
    name: "Name",
    email: "Email",
    mobile: "Mobile (optional)",
    message: "Message",
    send: "Send",
    allProducts: "All products",
    similar: "Similar products",
    categoriesPage: "All categories",
    categoriesHint: "Browse every electronics and home appliance department.",
    productsInCategory: "products",
    previous: "Previous",
    next: "Next",
    page: "Page",
    browseAll: "View all",
  },
} as const;

type MessageShape = {
  [K in keyof (typeof messages)["ar"]]: (typeof messages)["ar"][K] extends (
    ...args: infer A
  ) => infer R
    ? (...args: A) => R
    : string;
};

export type Messages = MessageShape;

export function getMessages(locale: Locale): Messages {
  return messages[locale] as Messages;
}
