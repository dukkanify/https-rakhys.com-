import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { SiteShell } from "@/components/SiteShell";
import { categories, isCategoryId } from "@/data/categories";
import { PAGE_SIZE, categoryCounts } from "@/data/products";
import { getMessages, isLocale } from "@/lib/i18n";
import { searchProducts, type SortKey } from "@/lib/search";
import type { CategoryId, Locale } from "@/types";

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    q?: string;
    category?: string;
    sort?: string;
    min?: string;
    max?: string;
    page?: string;
  }>;
}) {
  const { locale: raw } = await params;
  const sp = await searchParams;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const m = getMessages(locale);

  const category =
    sp.category && isCategoryId(sp.category) ? (sp.category as CategoryId) : "all";
  const sort = (["relevance", "price", "stores"].includes(sp.sort || "")
    ? sp.sort
    : "relevance") as SortKey;
  const minPrice = sp.min ? Number(sp.min) : undefined;
  const maxPrice = sp.max ? Number(sp.max) : undefined;
  const page = Math.max(1, Number(sp.page || 1) || 1);

  const results = searchProducts({
    locale,
    query: sp.q,
    category,
    sort,
    minPrice,
    maxPrice,
  });

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = results.slice(start, start + PAGE_SIZE);
  const from = results.length ? start + 1 : 0;
  const to = Math.min(start + PAGE_SIZE, results.length);
  const selectedCategory = category === "all" ? null : categories.find((item) => item.id === category);

  function href(next: Record<string, string | undefined>) {
    const params = new URLSearchParams();
    const merged = {
      q: sp.q,
      category: category === "all" ? undefined : category,
      sort: sort === "relevance" ? undefined : sort,
      min: sp.min,
      max: sp.max,
      page: currentPage > 1 ? String(currentPage) : undefined,
      ...next,
    };
    Object.entries(merged).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    const qs = params.toString();
    return `/${locale}/products${qs ? `?${qs}` : ""}`;
  }

  return (
    <SiteShell locale={locale} initialQuery={sp.q}>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-5 rounded-xl border border-line bg-white/80 p-4">
          <div>
            <p className="mb-2 text-sm font-semibold">{m.price}</p>
            <form className="flex items-center gap-2" action={`/${locale}/products`}>
              {sp.q ? <input type="hidden" name="q" value={sp.q} /> : null}
              {category !== "all" ? (
                <input type="hidden" name="category" value={category} />
              ) : null}
              <input
                name="min"
                defaultValue={sp.min || ""}
                placeholder="0"
                className="w-full rounded border border-line-input px-2 py-2 text-sm"
              />
              <span>-</span>
              <input
                name="max"
                defaultValue={sp.max || ""}
                placeholder="9999"
                className="w-full rounded border border-line-input px-2 py-2 text-sm"
              />
              <button type="submit" className="rounded bg-primary px-3 py-2 text-sm font-semibold text-secondary">
                {m.apply}
              </button>
            </form>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold">{m.departments}</p>
              <Link href={`/${locale}/categories`} className="text-xs text-primary hover:underline">
                {m.browseAll}
              </Link>
            </div>
            <div className="max-h-[70vh] space-y-1 overflow-auto pe-1">
              <Link
                href={href({ category: undefined, page: undefined })}
                className={`flex items-center justify-between rounded px-2 py-1.5 text-sm ${
                  category === "all" ? "bg-primary-soft font-semibold" : "hover:bg-surface-soft"
                }`}
              >
                <span>{m.allProducts}</span>
                <span className="text-xs text-muted">{results.length && category === "all" ? results.length : Object.values(categoryCounts).reduce((a, b) => a + b, 0)}</span>
              </Link>
              {categories.map((item) => (
                <Link
                  key={item.id}
                  href={href({ category: item.id, page: undefined })}
                  className={`flex items-center justify-between rounded px-2 py-1.5 text-sm ${
                    category === item.id ? "bg-primary-soft font-semibold" : "hover:bg-surface-soft"
                  }`}
                >
                  <span>{item.name[locale]}</span>
                  <span className="text-xs text-muted">{categoryCounts[item.id]}</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>

        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-semibold">
                {selectedCategory ? selectedCategory.name[locale] : m.products}
              </h1>
              <p className="text-sm text-muted">{m.showing(from, to, results.length)}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="text-muted">{m.sortBy}</span>
              <Link href={href({ sort: undefined, page: undefined })} className={sort === "relevance" ? "font-semibold" : ""}>
                {m.mostRelevant}
              </Link>
              <span>·</span>
              <Link href={href({ sort: "price", page: undefined })} className={sort === "price" ? "font-semibold" : ""}>
                {m.lowestPrice}
              </Link>
              <span>·</span>
              <Link href={href({ sort: "stores", page: undefined })} className={sort === "stores" ? "font-semibold" : ""}>
                {m.mostStores}
              </Link>
            </div>
          </div>

          <div className="mb-4 flex items-center justify-between rounded-lg bg-surface-soft px-3 py-2 text-sm text-muted">
            <span>
              {sp.q || category !== "all"
                ? `${selectedCategory ? selectedCategory.name[locale] : ""} ${sp.q ? `· ${sp.q}` : ""}`.trim()
                : m.noFilters}
            </span>
            <Link href={`/${locale}/products`}>{m.clearFilters}</Link>
          </div>

          {pageItems.length ? (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
              {pageItems.map((product) => (
                <ProductCard key={product.id} product={product} locale={locale} />
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-line p-10 text-center text-muted">
              {m.noResults}
            </p>
          )}

          {totalPages > 1 ? (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={href({ page: currentPage > 2 ? String(currentPage - 1) : undefined })}
                className={`rounded-md border px-4 py-2 text-sm ${
                  currentPage === 1 ? "pointer-events-none opacity-40" : "hover:border-primary"
                }`}
              >
                {m.previous}
              </Link>
              <span className="text-sm text-muted">
                {m.page} {currentPage} / {totalPages}
              </span>
              <Link
                href={href({ page: String(Math.min(totalPages, currentPage + 1)) })}
                className={`rounded-md border px-4 py-2 text-sm ${
                  currentPage === totalPages ? "pointer-events-none opacity-40" : "hover:border-primary"
                }`}
              >
                {m.next}
              </Link>
            </div>
          ) : null}
        </section>
      </div>
    </SiteShell>
  );
}
