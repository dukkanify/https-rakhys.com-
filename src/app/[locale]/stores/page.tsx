import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { stores } from "@/data/stores";
import { getMessages, isLocale, t } from "@/lib/i18n";
import type { Locale } from "@/types";

export default async function StoresPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const m = getMessages(locale);

  return (
    <SiteShell locale={locale}>
      <div className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="mb-6 text-2xl font-semibold">{m.stores}</h1>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {stores.map((store) => (
            <Link
              key={store.id}
              href={`/${locale}/products`}
              className="flex flex-col items-center rounded-xl border border-line bg-white p-6 text-center shadow-card transition hover:-translate-y-0.5 hover:border-primary"
            >
              <span
                className="mb-3 flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold text-white"
                style={{ backgroundColor: store.color }}
              >
                {store.initial}
              </span>
              <p className="font-semibold">{t(store.name, locale)}</p>
              <p className="mt-1 text-sm text-muted">
                {store.productCount.toLocaleString(locale === "ar" ? "ar-SA" : "en-SA")}{" "}
                {locale === "ar" ? "منتج" : "products"}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
