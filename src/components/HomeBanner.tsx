import Image from "next/image";
import Link from "next/link";
import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/types";

export function HomeBanner({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const headline =
    locale === "ar"
      ? "قارن أسعار الإلكترونيات من أشهر المتاجر في مكان واحد"
      : "Compare electronics prices across top stores in one place";
  const support =
    locale === "ar"
      ? "تتبع العروض الحقيقية ووفّر في كل عملية شراء."
      : "Track real deals and save on every purchase.";
  const cta = locale === "ar" ? "ابدأ المقارنة" : "Start comparing";
  const secondary = locale === "ar" ? "تصفح المتاجر" : "Browse stores";

  return (
    <section className="relative isolate min-h-[78vh] overflow-hidden border-b border-secondary/10">
      <div className="absolute inset-0 bg-gradient-to-br from-[#12310c] via-[#1a4a12] to-[#2ade00]" />
      <div className="absolute inset-0 opacity-40">
        <Image
          src="/products/phone.jpg"
          alt=""
          fill
          priority
          className="animate-drift object-cover"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-l from-[#061208]/95 via-[#0c1f0a]/88 to-[#12310c]/55" />
      <div className="absolute -start-16 top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute bottom-0 end-0 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />

      <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-4 py-16 md:py-20">
        <div className="animate-rise mb-5 inline-flex max-w-full flex-col">
          <p className="text-5xl font-bold tracking-tight text-white md:text-7xl">
            {m.siteName}
          </p>
          <span className="mt-3 h-1.5 w-24 rounded-full bg-primary" />
        </div>
        <h1 className="animate-rise-delay max-w-3xl text-2xl font-semibold leading-relaxed text-white md:text-4xl">
          {headline}
        </h1>
        <p className="animate-rise-delay-2 mt-4 max-w-xl text-base text-white/85 md:text-lg">
          {support}
        </p>
        <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
          <Link
            href={`/${locale}/products`}
            className="animate-pulse-soft rounded-md bg-primary px-6 py-3 text-sm font-semibold text-secondary transition hover:bg-white"
          >
            {cta}
          </Link>
          <Link
            href={`/${locale}/stores`}
            className="rounded-md border border-white/35 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            {secondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
