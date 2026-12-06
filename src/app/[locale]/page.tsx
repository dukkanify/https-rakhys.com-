import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeBanner } from "@/components/HomeBanner";
import { ProductCard } from "@/components/ProductCard";
import { SiteShell } from "@/components/SiteShell";
import { categories } from "@/data/categories";
import { categoryCounts, products } from "@/data/products";
import { getMessages, isLocale } from "@/lib/i18n";
import { getBestOffers } from "@/lib/search";
import type { CategoryId, Locale } from "@/types";

const offerTabs = [
  "smartphones",
  "laptops",
  "tvs",
  "kitchen",
  "audio",
  "gaming",
  "refrigerators",
  "accessories",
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
  const featuredCategories = categories.slice(0, 8);

  return (
    <SiteShell locale={locale}>
      <HomeBanner locale={locale} />

      <section className="section-shell py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-kicker">{m.categoriesPage}</p>
            <h2 className="section-title">{m.departments}</h2>
          </div>
          <Link
            href={`/${locale}/categories`}
            className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-medium text-secondary transition hover:border-primary"
          >
            {m.browseAll} · {categories.length}
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {featuredCategories.map((category, index) => (
            <Link
              key={category.id}
              href={`/${locale}/products?category=${category.id}`}
              className={`group relative overflow-hidden rounded-2xl border border-line/70 bg-secondary text-white shadow-card transition hover:-translate-y-1 hover:shadow-lift ${
                index === 0 ? "md:col-span-2 md:row-span-2 min-h-[280px]" : "min-h-[160px]"
              }`}
            >
              <Image
                src={category.image}
                alt={category.name[locale]}
                fill
                className="object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-70"
                sizes="(max-width:768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <p className="text-lg font-semibold md:text-xl">{category.name[locale]}</p>
                <p className="mt-1 text-sm text-primary">
                  {categoryCounts[category.id]} {m.productsInCategory}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell pb-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-kicker">{m.siteName}</p>
            <h2 className="section-title">{m.bestOffers}</h2>
          </div>
          <Link
            href={`/${locale}/products`}
            className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-medium text-secondary transition hover:border-primary"
          >
            {m.allProducts} · {products.length}
          </Link>
        </div>

        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          {offerTabs.map((id) => {
            const category = categories.find((item) => item.id === id);
            if (!category) return null;
            const active = selected === id;
            return (
              <Link
                key={id}
                href={`/${locale}?category=${id}`}
                className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm transition ${
                  active
                    ? "bg-secondary font-semibold text-primary"
                    : "border border-line bg-white text-muted hover:border-primary hover:text-secondary"
                }`}
              >
                {category.name[locale]}
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {offers.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale} />
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
