import Link from "next/link";
import { HomeBanner } from "@/components/HomeBanner";
import { ProductCard } from "@/components/ProductCard";
import { SiteShell } from "@/components/SiteShell";
import { categories } from "@/data/categories";
import { isLocale, getMessages } from "@/lib/i18n";
import { getBestOffers } from "@/lib/search";
import type { CategoryId, Locale } from "@/types";
import { notFound } from "next/navigation";

const offerTabs = [
  "smartphones",
  "tablets",
  "laptops",
  "tvs",
  "refrigerators",
  "washers",
] as const;

export default async function LocaleHomePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale: raw } = await params;
  const query = await searchParams;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const m = getMessages(locale);

  const selected =
    query.category && offerTabs.includes(query.category as (typeof offerTabs)[number])
      ? (query.category as CategoryId)
      : "smartphones";

  const offers = getBestOffers(selected);

  return (
    <SiteShell locale={locale}>
      <HomeBanner locale={locale} />

      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">{m.bestOffers}</h2>
          <Link href={`/${locale}/products`} className="text-sm text-muted hover:text-ink">
            {m.allProducts}
          </Link>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {offerTabs.map((id) => {
            const category = categories.find((item) => item.id === id);
            if (!category) return null;
            const active = selected === id;
            return (
              <Link
                key={id}
                href={`/${locale}?category=${id}`}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  active
                    ? "border-primary bg-primary-soft font-semibold text-secondary"
                    : "border-line text-muted hover:border-primary hover:text-ink"
                }`}
              >
                {category.name[locale]}
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          {offers.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8">
        <h2 className="mb-4 text-xl font-semibold">{m.stores}</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {categories.slice(0, 4).map((category) => (
            <Link
              key={category.id}
              href={`/${locale}/products?category=${category.id}`}
              className="rounded-xl border border-line bg-surface-faint px-4 py-6 text-center transition hover:border-primary hover:bg-primary-soft"
            >
              <p className="font-semibold">{category.name[locale]}</p>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
