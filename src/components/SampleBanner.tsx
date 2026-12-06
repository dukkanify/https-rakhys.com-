import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/types";

export function SampleBanner({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  return (
    <div className="border-b border-primary/15 bg-secondary/95 text-center text-[11px] text-primary/90 md:text-xs">
      <p className="mx-auto max-w-7xl px-4 py-1.5 tracking-wide">
        {locale === "ar"
          ? `${m.siteName} · نسخة تجريبية بكتالوج كامل للعرض والمقارنة`
          : `${m.siteName} · Demo build with a full sample catalog`}
      </p>
    </div>
  );
}
