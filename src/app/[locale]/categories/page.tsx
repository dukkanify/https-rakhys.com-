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
      <div className="section-shell py-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-kicker">{m.siteName}</p>
            <h1 className="section-title">{m.categoriesPage}</h1>
            <p className="mt-3 max-w-2xl text-muted">{m.categoriesHint}</p>
          </div>
          <Link
            href={`/${locale}/products`}
            className="rounded-xl bg-secondary px-4 py-2.5 text-sm font-semibold text-primary"
          >
            {m.allProducts} · {products.length}
          </Link>
        </div>

        <div className="space-y-12">
          {groups.map((group) => (
            <section key={group.group.en}>
              <h2 className="mb-5 text-xl font-semibold text-secondary">{group.group[locale]}</h2>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {group.items.map((category) => (
                  <Link
                    key={category.id}
                    href={`/${locale}/products?category=${category.id}`}
                    className="group overflow-hidden rounded-2xl border border-line/70 bg-white shadow-card transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift"
                  >
                    <div className="relative aspect-[5/4] bg-surface-faint">
                      <Image
                        src={category.image}
                        alt={category.name[locale]}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-105"
                        sizes="(max-width:768px) 50vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-secondary/55 to-transparent" />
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
