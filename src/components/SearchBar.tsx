"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/types";

export function SearchBar({
  locale,
  initialQuery = "",
}: {
  locale: Locale;
  initialQuery?: string;
}) {
  const router = useRouter();
  const m = getMessages(locale);
  const [query, setQuery] = useState(initialQuery);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const q = query.trim();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    router.push(`/${locale}/products${params.toString() ? `?${params}` : ""}`);
  }

  return (
    <form
      action={`/${locale}/products`}
      method="get"
      onSubmit={onSubmit}
      className="flex w-full max-w-3xl overflow-hidden rounded-md border border-line-input bg-white shadow-card focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20"
    >
      <button
        type="submit"
        className="flex h-[46px] w-[48px] shrink-0 items-center justify-center bg-primary text-secondary transition hover:bg-primary-hover hover:text-white"
        aria-label={m.searchPlaceholder}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </button>
      <input
        name="q"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={m.searchPlaceholder}
        className="h-[46px] w-full bg-transparent px-3 text-base text-ink outline-none placeholder:text-muted-faint"
      />
    </form>
  );
}
