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
    <header className="border-b border-line bg-gradient-to-b from-primary-soft to-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <Link href={`/${locale}`} className="shrink-0">
            <Image
              src="/image/logo.svg"
              alt={m.siteName}
              width={104}
              height={56}
              priority
              className="h-12 w-auto"
            />
          </Link>

          <div className="order-3 w-full md:order-none md:mx-4 md:flex-1">
            <SearchBar locale={locale} initialQuery={initialQuery} />
          </div>

          <div className="ms-auto flex items-center gap-3 text-sm text-muted">
            <div className="flex items-center gap-2">
              <Link
                href={`/ar`}
                className={locale === "ar" ? "font-semibold text-ink" : "hover:text-ink"}
              >
                العربية
              </Link>
              <span>/</span>
              <Link
                href={`/en`}
                className={locale === "en" ? "font-semibold text-ink" : "hover:text-ink"}
              >
                English
              </Link>
            </div>
            <Link href={`/${locale}/contact`} className="hidden items-center gap-1 hover:text-ink sm:inline-flex">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" />
                </svg>
              </span>
              {m.signIn}
            </Link>
            <Link
              href={`/${otherLocale}`}
              className="sr-only"
            >
              {otherLocale}
            </Link>
          </div>
        </div>

        <nav className="flex items-center gap-4 overflow-x-auto pb-1 text-[15px] font-medium text-muted">
          <details className="relative">
            <summary className="cursor-pointer list-none whitespace-nowrap hover:text-ink">
              {m.departments} ▾
            </summary>
            <div className="absolute start-0 z-20 mt-2 min-w-48 rounded-lg border border-line bg-white p-2 shadow-lg">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/${locale}/products?category=${category.id}`}
                  className="block rounded px-3 py-2 text-sm text-ink hover:bg-primary-soft"
                >
                  {category.name[locale]}
                </Link>
              ))}
            </div>
          </details>

          <Link href={`/${locale}/stores`} className="whitespace-nowrap hover:text-ink">
            {m.stores}
          </Link>

          {navCategoryIds.map((id) => {
            const category = categories.find((item) => item.id === id);
            if (!category) return null;
            return (
              <Link
                key={id}
                href={`/${locale}/products?category=${id}`}
                className="whitespace-nowrap hover:text-ink"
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
            className="whitespace-nowrap text-secondary hover:text-ink"
          >
            {m.intelligence}
          </a>
        </nav>
      </div>
    </header>
  );
}
