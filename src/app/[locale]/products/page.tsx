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
  const allCount = Object.values(categoryCounts).reduce((a, b) => a + b, 0);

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
      <div className="section-shell grid gap-6 py-8 lg:grid-cols-[280px_1fr]">
        <aside className="surface-panel h-fit space-y-6 p-5">
          <div>
            <p className="mb-3 text-sm font-semibold text-secondary">{m.price}</p>
            <form className="flex items-center gap-2" action={`/${locale}/products`}>
              {sp.q ? <input type="hidden" name="q" value={sp.q} /> : null}
              {category !== "all" ? (
                <input type="hidden" name="category" value={category} />
              ) : null}
              <input
                name="min"
                defaultValue={sp.min || ""}
                placeholder="0"
                className="w-full rounded-xl border border-line-input bg-white px-3 py-2.5 text-sm outline-none focus:border-primary"
              />
              <span className="text-muted">-</span>
              <input
                name="max"
                defaultValue={sp.max || ""}
                placeholder="9999"
                className="w-full rounded-xl border border-line-input bg-white px-3 py-2.5 text-sm outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="rounded-xl bg-primary px-3 py-2.5 text-sm font-semibold text-secondary transition hover:bg-primary-hover hover:text-white"
              >
                {m.apply}
              </button>
            </form>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-secondary">{m.departments}</p>
              <Link href={`/${locale}/categories`} className="text-xs font-medium text-primary-hover hover:underline">
                {m.browseAll}
              </Link>
            </div>
            <div className="max-h-[70vh] space-y-1 overflow-auto pe-1">
              <Link
                href={href({ category: undefined, page: undefined })}
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
                  category === "all"
                    ? "bg-secondary font-semibold text-primary"
                    : "hover:bg-primary-soft"
                }`}
              >
                <span>{m.allProducts}</span>
                <span className={`text-xs ${category === "all" ? "text-primary/80" : "text-muted"}`}>
                  {category === "all" ? results.length : allCount}
                </span>
              </Link>
              {categories.map((item) => (
                <Link
                  key={item.id}
                  href={href({ category: item.id, page: undefined })}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
                    category === item.id
                      ? "bg-secondary font-semibold text-primary"
                      : "hover:bg-primary-soft"
                  }`}
                >
                  <span>{item.name[locale]}</span>
                  <span className={`text-xs ${category === item.id ? "text-primary/80" : "text-muted"}`}>
                    {categoryCounts[item.id]}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </aside>

        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-kicker">{m.products}</p>
              <h1 className="text-3xl font-semibold tracking-tight text-secondary">
                {selectedCategory ? selectedCategory.name[locale] : m.products}
              </h1>
              <p className="mt-2 text-sm text-muted">{m.showing(from, to, results.length)}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-white/80 p-1 text-sm">
              <span className="px-2 text-muted">{m.sortBy}</span>
              {(
                [
                  { key: "relevance", label: m.mostRelevant, value: undefined },
                  { key: "price", label: m.lowestPrice, value: "price" },
                  { key: "stores", label: m.mostStores, value: "stores" },
                ] as const
              ).map((item) => (
                <Link
                  key={item.key}
                  href={href({ sort: item.value, page: undefined })}
                  className={`rounded-lg px-3 py-1.5 transition ${
                    sort === item.key
                      ? "bg-secondary font-semibold text-primary"
                      : "text-muted hover:text-secondary"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mb-5 flex items-center justify-between rounded-xl border border-line/70 bg-white/70 px-4 py-3 text-sm text-muted">
            <span>
              {sp.q || category !== "all"
                ? `${selectedCategory ? selectedCategory.name[locale] : ""} ${sp.q ? `· ${sp.q}` : ""}`.trim()
                : m.noFilters}
            </span>
            <Link href={`/${locale}/products`} className="font-medium text-secondary hover:text-primary-hover">
              {m.clearFilters}
            </Link>
          </div>

          {pageItems.length ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {pageItems.map((product) => (
                <ProductCard key={product.id} product={product} locale={locale} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-line bg-white/60 p-12 text-center text-muted">
              {m.noResults}
            </p>
          )}

          {totalPages > 1 ? (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={href({ page: currentPage > 2 ? String(currentPage - 1) : undefined })}
                className={`rounded-xl border border-line bg-white px-5 py-2.5 text-sm transition ${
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
                className={`rounded-xl border border-line bg-white px-5 py-2.5 text-sm transition ${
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
