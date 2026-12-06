import { notFound } from "next/navigation";
import { dir, isLocale } from "@/lib/i18n";
import type { Locale } from "@/types";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return (
    <div lang={locale} dir={dir(locale)}>
      {children}
    </div>
  );
}
