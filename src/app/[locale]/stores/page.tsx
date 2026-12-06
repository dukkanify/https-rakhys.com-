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
      <div className="section-shell py-10">
        <div className="mb-10">
          <p className="section-kicker">{m.siteName}</p>
          <h1 className="section-title">{m.stores}</h1>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {stores.map((store) => (
            <Link
              key={store.id}
              href={`/${locale}/products`}
              className="group flex flex-col items-center rounded-2xl border border-line/70 bg-white p-7 text-center shadow-card transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift"
            >
              <span
                className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-bold text-white shadow-card transition group-hover:scale-105"
                style={{ backgroundColor: store.color }}
              >
                {store.initial}
              </span>
              <p className="font-semibold text-ink">{t(store.name, locale)}</p>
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
