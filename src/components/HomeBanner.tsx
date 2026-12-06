import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/types";

export function HomeBanner({ locale }: { locale: Locale }) {
  const m = getMessages(locale);

  return (
    <section className="mx-auto max-w-7xl px-4 pt-4">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#ff6a00] via-[#ff8a1f] to-[#ffb347] px-6 py-10 text-white shadow-sm md:px-10">
        <div className="relative z-10 max-w-xl">
          <p className="mb-2 text-sm uppercase tracking-wide text-white/80">eBay</p>
          <h1 className="mb-3 text-2xl font-semibold md:text-4xl">
            {locale === "ar"
              ? "اكتشف منتجاتك المفضلة بخصم 15%"
              : "Explore new faves with 15% off"}
          </h1>
          <p className="text-white/90">
            {locale === "ar"
              ? "وفّر أكثر على منتجات مختارة عبر راخص."
              : "Score savings on select finds with Rakhys."}
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 md:absolute md:bottom-8 md:end-8 md:mt-0">
          {[
            locale === "ar" ? "توفير" : "Savings",
            locale === "ar" ? "كوبون" : "Coupon",
            "15%",
          ].map((label) => (
            <div
              key={label}
              className="rounded-xl bg-black/20 px-4 py-3 text-sm font-semibold backdrop-blur"
            >
              {label}
            </div>
          ))}
        </div>
        <p className="sr-only">{m.tagline}</p>
      </div>
    </section>
  );
}
