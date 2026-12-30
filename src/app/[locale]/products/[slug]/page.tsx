import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OfferList } from "@/components/OfferList";
import { Price } from "@/components/Price";
import { ProductCard } from "@/components/ProductCard";
import { SiteShell } from "@/components/SiteShell";
import { StoreAvatar } from "@/components/StoreAvatar";
import { getCategory } from "@/data/categories";
import { getProductBySlug } from "@/data/products";
import { availableOffers, bestOffer, priceRange, storeCount } from "@/lib/format";
import { getMessages, isLocale, t } from "@/lib/i18n";
import { getSimilarProducts } from "@/lib/search";
import type { Locale } from "@/types";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const m = getMessages(locale);
  const category = getCategory(product.category);
  const offer = bestOffer(product);
  const range = priceRange(product);
  const count = storeCount(product);
  const storeIds = [...new Set(availableOffers(product).map((item) => item.storeId))].slice(0, 6);
  const similar = getSimilarProducts(product);

  return (
    <SiteShell locale={locale}>
      <div className="section-shell py-8">
        <nav className="mb-6 text-sm text-muted">
          <Link href={`/${locale}`} className="hover:text-secondary">
            {m.home}
          </Link>
          <span className="mx-2 text-line">/</span>
          {category ? (
            <>
              <Link
                href={`/${locale}/products?category=${category.id}`}
                className="hover:text-secondary"
              >
                {category.name[locale]}
              </Link>
              <span className="mx-2 text-line">/</span>
            </>
          ) : null}
          <span className="text-ink">{t(product.name, locale)}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr]">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-line/70 bg-surface-faint shadow-card">
            <Image
              src={product.image}
              alt={t(product.name, locale)}
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/25 to-transparent" />
          </div>

          <div>
            <p className="section-kicker">{m.siteName}</p>
            <h1 className="mb-4 text-3xl font-semibold leading-snug tracking-tight text-secondary md:text-4xl">
              {t(product.name, locale)}
            </h1>

            <div className="mb-5 flex flex-wrap items-center gap-3">
              <div className="flex -space-x-1 space-x-reverse">
                {storeIds.map((storeId) => (
                  <StoreAvatar key={storeId} storeId={storeId} size={28} />
                ))}
              </div>
              <span className="rounded-xl bg-primary-soft px-3 py-1.5 text-sm font-medium text-secondary">
                {m.fromStores(count)}
              </span>
              <label className="inline-flex items-center gap-2 rounded-xl border border-line bg-white/80 px-3 py-1.5 text-sm text-muted">
                <input type="checkbox" className="accent-primary" />
                {m.compare}
              </label>
            </div>

            <p className="mb-5 leading-8 text-muted">{t(product.summary, locale)}</p>

            {offer ? (
              <div className="mb-7 rounded-2xl border border-primary/25 bg-primary-soft/60 px-5 py-4">
                <p className="text-sm text-muted">{m.startsFrom}</p>
                <div className="mt-1 flex flex-wrap items-baseline gap-2">
                  <Price value={range.min} locale={locale} />
                  <span className="text-sm text-muted">{m.upTo}</span>
                  <Price value={range.max} locale={locale} />
                </div>
              </div>
            ) : null}

            <div className="mb-6 flex flex-wrap gap-1 border-b border-line text-sm">
              {[m.prices, m.priceHistory, m.description, m.specifications].map((label, index) => (
                <span
                  key={label}
                  className={`rounded-t-xl px-4 py-2.5 ${
                    index === 0
                      ? "border-b-2 border-primary font-semibold text-secondary"
                      : "text-muted"
                  }`}
                >
                  {label}
                </span>
              ))}
            </div>

            <OfferList product={product} locale={locale} />

            <div className="mt-8 overflow-hidden rounded-2xl border border-line/70 bg-white shadow-card">
              <table className="min-w-full text-sm">
                <tbody>
                  {product.specs.map((spec) => (
                    <tr key={spec.label.en} className="border-b border-line last:border-0">
                      <th className="bg-surface-soft/80 px-4 py-3.5 text-start font-medium text-muted">
                        {t(spec.label, locale)}
                      </th>
                      <td className="px-4 py-3.5 text-ink">{t(spec.value, locale)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {similar.length ? (
          <section className="mt-16">
            <div className="mb-6">
              <p className="section-kicker">{m.products}</p>
              <h2 className="section-title text-2xl md:text-3xl">{m.similar}</h2>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {similar.map((item) => (
                <ProductCard key={item.id} product={item} locale={locale} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </SiteShell>
  );
}
