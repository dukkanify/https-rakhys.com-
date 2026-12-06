import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/types";

export function SampleBanner({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  return (
    <div className="border-b border-primary/20 bg-secondary text-center text-xs text-primary md:text-sm">
      <p className="mx-auto max-w-7xl px-4 py-2">
        {locale === "ar"
          ? `نسخة جاهزة من ${m.siteName}: كل الأقسام مع كتالوج تجريبي كامل للمقارنة والبحث. الربط مع المتاجر الحقيقية هو الخطوة التالية.`
          : `Ready ${m.siteName}: every department with a full sample catalog for search and comparison. Live store feeds are next.`}
      </p>
    </div>
  );
}
