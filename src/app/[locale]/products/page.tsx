import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { SiteShell } from "@/components/SiteShell";
import { categories } from "@/data/categories";
import { getMessages, isLocale } from "@/lib/i18n";
import { searchProducts, type SortKey } from "@/lib/search";
import type { CategoryId, Locale } from "@/types";
import { notFound } from "next/navigation";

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
  }>;
}) {
  const { locale: raw } = await params;
  const sp = await searchParams;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const m = getMessages(locale);

  const category = (sp.category as CategoryId | undefined) ?? "all";
  const sort = (["relevance", "price", "stores"].includes(sp.sort || "")
    ? sp.sort
    : "relevance") as SortKey;
  const minPrice = sp.min ? Number(sp.min) : undefined;
  const maxPrice = sp.max ? Number(sp.max) : undefined;

  const results = searchProducts({
    locale,
    query: sp.q,
    category,
    sort,
    minPrice,
    maxPrice,
  });

  const from = results.length ? 1 : 0;
  const to = results.length;

  function href(next: Record<string, string | undefined>) {
    const params = new URLSearchParams();
    const merged = {
      q: sp.q,
      category: category === "all" ? undefined : category,
      sort: sort === "relevance" ? undefined : sort,
      min: sp.min,
      max: sp.max,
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
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-5 rounded-xl border border-line p-4">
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
              <button type="submit" className="rounded bg-primary px-3 py-2 text-sm font-semibold text-white">
                {m.apply}
              </button>
            </form>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold">{m.departments}</p>
            <div className="space-y-1">
              <Link
                href={href({ category: undefined })}
                className={`block rounded px-2 py-1.5 text-sm ${
                  category === "all" ? "bg-primary-soft font-semibold" : "hover:bg-surface-soft"
                }`}
              >
                {m.allProducts}
              </Link>
              {categories.map((item) => (
                <Link
                  key={item.id}
                  href={href({ category: item.id })}
                  className={`block rounded px-2 py-1.5 text-sm ${
                    category === item.id ? "bg-primary-soft font-semibold" : "hover:bg-surface-soft"
                  }`}
                >
                  {item.name[locale]}
                </Link>
              ))}
            </div>
          </div>
        </aside>

        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-semibold">{m.products}</h1>
              <p className="text-sm text-muted">{m.showing(from, to, results.length)}</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted">{m.sortBy}</span>
              <Link href={href({ sort: undefined })} className={sort === "relevance" ? "font-semibold" : ""}>
                {m.mostRelevant}
              </Link>
              <span>·</span>
              <Link href={href({ sort: "price" })} className={sort === "price" ? "font-semibold" : ""}>
                {m.lowestPrice}
              </Link>
              <span>·</span>
              <Link href={href({ sort: "stores" })} className={sort === "stores" ? "font-semibold" : ""}>
                {m.mostStores}
              </Link>
            </div>
          </div>

          <div className="mb-4 flex items-center justify-between rounded-lg bg-surface-soft px-3 py-2 text-sm text-muted">
            <span>{m.noFilters}</span>
            <Link href={`/${locale}/products`}>{m.clearFilters}</Link>
          </div>

          {results.length ? (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} locale={locale} />
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-line p-10 text-center text-muted">
              {m.noResults}
            </p>
          )}
        </section>
      </div>
    </SiteShell>
  );
}
