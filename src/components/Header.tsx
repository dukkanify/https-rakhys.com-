import Image from "next/image";
import Link from "next/link";
import { SearchBar } from "@/components/SearchBar";
import { categories } from "@/data/categories";
import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/types";

const navCategoryIds = [
  "smartphones",
  "laptops",
  "tvs",
  "kitchen",
  "audio",
] as const;

export function Header({
  locale,
  initialQuery,
}: {
  locale: Locale;
  initialQuery?: string;
}) {
  const m = getMessages(locale);
  const otherLocale = locale === "ar" ? "en" : "ar";

  return (
    <header className="sticky top-0 z-40 border-b border-white/40 bg-[#f7faf5]/80 backdrop-blur-xl">
      <div className="section-shell flex flex-col gap-3 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <Link href={`/${locale}`} className="group shrink-0">
            <Image
              src="/image/logo.svg"
              alt={m.siteName}
              width={118}
              height={64}
              priority
              className="h-11 w-auto transition duration-300 group-hover:scale-[1.03] md:h-12"
            />
          </Link>

          <div className="order-3 w-full md:order-none md:mx-3 md:flex-1">
            <SearchBar locale={locale} initialQuery={initialQuery} />
          </div>

          <div className="ms-auto flex items-center gap-2 text-sm text-muted">
            <div className="flex items-center gap-2 rounded-xl border border-line/80 bg-white/70 px-2.5 py-1.5">
              <Link
                href={`/ar`}
                className={locale === "ar" ? "font-semibold text-secondary" : "hover:text-ink"}
              >
                العربية
              </Link>
              <span className="text-line">/</span>
              <Link
                href={`/en`}
                className={locale === "en" ? "font-semibold text-secondary" : "hover:text-ink"}
              >
                English
              </Link>
            </div>
            <Link
              href={`/${locale}/contact`}
              className="hidden items-center gap-2 rounded-xl border border-line/80 bg-white/70 px-3 py-1.5 hover:border-primary sm:inline-flex"
            >
              {m.signIn}
            </Link>
            <Link href={`/${otherLocale}`} className="sr-only">
              {otherLocale}
            </Link>
          </div>
        </div>

        <nav className="flex items-center gap-1 overflow-x-auto pb-1 text-sm font-medium text-muted">
          <details className="relative">
            <summary className="cursor-pointer list-none whitespace-nowrap rounded-xl px-3 py-2 hover:bg-white hover:text-secondary">
              {m.departments}
            </summary>
            <div className="absolute start-0 z-20 mt-2 max-h-[70vh] min-w-72 overflow-auto rounded-2xl border border-line bg-white p-2 shadow-brand">
              <Link
                href={`/${locale}/categories`}
                className="mb-1 block rounded-xl bg-secondary px-3 py-2.5 text-sm font-semibold text-primary"
              >
                {m.categoriesPage}
              </Link>
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/${locale}/products?category=${category.id}`}
                  className="block rounded-xl px-3 py-2 text-sm text-ink hover:bg-primary-soft"
                >
                  {category.name[locale]}
                </Link>
              ))}
            </div>
          </details>

          <Link href={`/${locale}/products`} className="whitespace-nowrap rounded-xl px-3 py-2 hover:bg-white hover:text-secondary">
            {m.products}
          </Link>
          <Link href={`/${locale}/stores`} className="whitespace-nowrap rounded-xl px-3 py-2 hover:bg-white hover:text-secondary">
            {m.stores}
          </Link>

          {navCategoryIds.map((id) => {
            const category = categories.find((item) => item.id === id);
            if (!category) return null;
            return (
              <Link
                key={id}
                href={`/${locale}/products?category=${id}`}
                className="whitespace-nowrap rounded-xl px-3 py-2 hover:bg-white hover:text-secondary"
              >
                {category.name[locale]}
              </Link>
            );
          })}

          <a
            href="https://intelligence.rakhys.com/"
            target="_blank"
            rel="noreferrer"
            className="ms-1 whitespace-nowrap rounded-xl bg-secondary px-3 py-2 text-primary transition hover:bg-ink"
          >
            {m.intelligence}
          </a>
        </nav>
      </div>
    </header>
  );
}
