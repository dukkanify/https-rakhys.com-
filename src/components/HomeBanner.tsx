import Image from "next/image";
import Link from "next/link";
import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/types";

export function HomeBanner({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const headline =
    locale === "ar"
      ? "قارن. وفّر. اشترِ بذكاء."
      : "Compare. Save. Buy smarter.";
  const support =
    locale === "ar"
      ? "أسعار الإلكترونيات من أشهر المتاجر السعودية في شاشة واحدة."
      : "Electronics prices from top Saudi stores, in one screen.";
  const cta = locale === "ar" ? "استكشف العروض" : "Explore deals";
  const secondary = locale === "ar" ? "كل الأقسام" : "All categories";

  return (
    <section className="relative isolate min-h-[86vh] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/products/phone.jpg"
          alt=""
          fill
          priority
          className="animate-pan object-cover"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(8,24,6,0.96)_0%,rgba(15,42,11,0.82)_48%,rgba(42,222,0,0.28)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--background)] to-transparent" />

      <div className="section-shell relative flex min-h-[86vh] flex-col justify-end pb-16 pt-28 md:justify-center md:pb-24 md:pt-20">
        <div className="max-w-3xl">
          <p className="animate-rise mb-2 inline-flex rounded-lg bg-secondary/80 px-3 py-1.5 text-xs font-semibold tracking-[0.14em] text-primary shadow-card backdrop-blur-md">
            {m.tagline}
          </p>
          <p className="animate-rise mt-3 text-6xl font-bold leading-none tracking-tight text-white md:text-8xl">
            {m.siteName}
          </p>
          <h1 className="animate-rise-delay mt-6 max-w-2xl text-3xl font-semibold leading-snug text-white md:text-5xl">
            {headline}
          </h1>
          <p className="animate-rise-delay-2 mt-5 max-w-xl text-base text-white/80 md:text-lg">
            {support}
          </p>
          <div className="animate-rise-delay-2 mt-9 flex flex-wrap gap-3">
            <Link
              href={`/${locale}/products`}
              className="rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-secondary transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lift"
            >
              {cta}
            </Link>
            <Link
              href={`/${locale}/categories`}
              className="rounded-xl border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
            >
              {secondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
