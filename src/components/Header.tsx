import Image from "next/image";
import Link from "next/link";
import { SearchBar } from "@/components/SearchBar";
import { categories } from "@/data/categories";
import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/types";

const navCategoryIds = [
  "smartphones",
  "tablets",
  "laptops",
  "tvs",
  "refrigerators",
  "washers",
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
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <Link href={`/${locale}`} className="group shrink-0">
            <Image
              src="/image/logo.svg"
              alt={m.siteName}
              width={118}
              height={64}
              priority
              className="h-12 w-auto transition duration-300 group-hover:scale-[1.03] md:h-14"
            />
          </Link>

          <div className="order-3 w-full md:order-none md:mx-4 md:flex-1">
            <SearchBar locale={locale} initialQuery={initialQuery} />
          </div>

          <div className="ms-auto flex items-center gap-3 text-sm text-muted">
            <div className="flex items-center gap-2 rounded-md bg-surface-soft px-2 py-1">
              <Link
                href={`/ar`}
                className={locale === "ar" ? "font-semibold text-secondary" : "hover:text-ink"}
              >
                العربية
              </Link>
              <span className="text-line-soft">/</span>
              <Link
                href={`/en`}
                className={locale === "en" ? "font-semibold text-secondary" : "hover:text-ink"}
              >
                English
              </Link>
            </div>
            <Link
              href={`/${locale}/contact`}
              className="hidden items-center gap-2 rounded-md border border-line px-2.5 py-1.5 hover:border-primary hover:text-secondary sm:inline-flex"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary-soft text-secondary">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                  <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" />
                </svg>
              </span>
              {m.signIn}
            </Link>
            <Link href={`/${otherLocale}`} className="sr-only">
              {otherLocale}
            </Link>
          </div>
        </div>

        <nav className="flex items-center gap-4 overflow-x-auto pb-1 text-[15px] font-medium text-muted">
          <details className="relative">
            <summary className="cursor-pointer list-none whitespace-nowrap hover:text-secondary">
              {m.departments} ▾
            </summary>
            <div className="absolute start-0 z-20 mt-2 max-h-[70vh] min-w-64 overflow-auto rounded-lg border border-line bg-white p-2 shadow-brand">
              <Link
                href={`/${locale}/categories`}
                className="mb-1 block rounded-md bg-primary-soft px-3 py-2 text-sm font-semibold text-secondary"
              >
                {m.categoriesPage}
              </Link>
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/${locale}/products?category=${category.id}`}
                  className="block rounded-md px-3 py-2 text-sm text-ink hover:bg-primary-soft"
                >
                  {category.name[locale]}
                </Link>
              ))}
            </div>
          </details>

          <Link href={`/${locale}/products`} className="whitespace-nowrap hover:text-secondary">
            {m.products}
          </Link>
          <Link href={`/${locale}/stores`} className="whitespace-nowrap hover:text-secondary">
            {m.stores}
          </Link>

          {navCategoryIds.map((id) => {
            const category = categories.find((item) => item.id === id);
            if (!category) return null;
            return (
              <Link
                key={id}
                href={`/${locale}/products?category=${id}`}
                className="whitespace-nowrap hover:text-secondary"
              >
                {category.name[locale]}
              </Link>
            );
          })}

          <span className="mx-1 hidden h-4 w-px bg-line sm:inline-block" />
          <a
            href="https://intelligence.rakhys.com/"
            target="_blank"
            rel="noreferrer"
            className="whitespace-nowrap rounded-md bg-secondary px-2.5 py-1 text-sm font-semibold text-primary transition hover:bg-ink"
          >
            {m.intelligence}
          </a>
        </nav>
      </div>
    </header>
  );
}
