import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { categoryGroups } from "@/data/categories";
import { categoryCounts, products } from "@/data/products";
import { getMessages, isLocale } from "@/lib/i18n";
import type { Locale } from "@/types";

export default async function CategoriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const m = getMessages(locale);
  const groups = categoryGroups();

  return (
    <SiteShell locale={locale}>
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold text-secondary">{m.categoriesPage}</h1>
            <p className="mt-2 text-muted">{m.categoriesHint}</p>
          </div>
          <Link
            href={`/${locale}/products`}
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-secondary"
          >
            {m.allProducts} · {products.length}
          </Link>
        </div>

        <div className="space-y-10">
          {groups.map((group) => (
            <section key={group.group.en}>
              <h2 className="mb-4 text-xl font-semibold text-secondary">{group.group[locale]}</h2>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
                {group.items.map((category) => (
                  <Link
                    key={category.id}
                    href={`/${locale}/products?category=${category.id}`}
                    className="group overflow-hidden rounded-xl border border-line bg-white shadow-card transition hover:-translate-y-0.5 hover:border-primary hover:shadow-brand"
                  >
                    <div className="relative aspect-[4/3] bg-surface-faint">
                      <Image
                        src={category.image}
                        alt={category.name[locale]}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        sizes="(max-width:768px) 50vw, 25vw"
                      />
                    </div>
                    <div className="p-4">
                      <p className="font-semibold text-ink">{category.name[locale]}</p>
                      <p className="mt-1 text-sm text-muted">
                        {categoryCounts[category.id]} {m.productsInCategory}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
