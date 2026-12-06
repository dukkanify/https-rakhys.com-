import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { HomeBanner } from "@/components/HomeBanner";
import { ProductCard } from "@/components/ProductCard";
import { SiteShell } from "@/components/SiteShell";
import { categories } from "@/data/categories";
import { categoryCounts, products } from "@/data/products";
import { isLocale, getMessages } from "@/lib/i18n";
import { getBestOffers } from "@/lib/search";
import type { CategoryId, Locale } from "@/types";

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
    query.category && categories.some((item) => item.id === query.category)
      ? (query.category as CategoryId)
      : "smartphones";

  const offers = getBestOffers(selected);

  return (
    <SiteShell locale={locale}>
      <HomeBanner locale={locale} />

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-sm font-semibold text-primary">{m.categoriesPage}</p>
            <h2 className="text-2xl font-semibold text-secondary">{m.departments}</h2>
          </div>
          <Link href={`/${locale}/categories`} className="text-sm font-medium text-muted hover:text-secondary">
            {m.browseAll} · {categories.length}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/${locale}/products?category=${category.id}`}
              className="group overflow-hidden rounded-xl border border-line bg-white shadow-card transition hover:-translate-y-0.5 hover:border-primary"
            >
              <div className="relative aspect-[5/3] bg-surface-faint">
                <Image
                  src={category.image}
                  alt={category.name[locale]}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="200px"
                />
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-secondary">{category.name[locale]}</p>
                <p className="text-xs text-muted">
                  {categoryCounts[category.id]} {m.productsInCategory}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-sm font-semibold text-primary">{m.siteName}</p>
            <h2 className="text-2xl font-semibold text-secondary">{m.bestOffers}</h2>
          </div>
          <Link href={`/${locale}/products`} className="text-sm text-muted hover:text-secondary">
            {m.allProducts} · {products.length}
          </Link>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = selected === category.id;
            return (
              <Link
                key={category.id}
                href={`/${locale}?category=${category.id}`}
                className={`rounded-md border px-3 py-1.5 text-sm transition ${
                  active
                    ? "border-secondary bg-secondary font-semibold text-primary"
                    : "border-line bg-white text-muted hover:border-primary hover:text-secondary"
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
    </SiteShell>
  );
}
