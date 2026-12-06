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
      <div className="mx-auto max-w-7xl px-4 py-6">
        <nav className="mb-4 text-sm text-muted">
          <Link href={`/${locale}`}>{m.home}</Link>
          <span className="mx-2">/</span>
          {category ? (
            <>
              <Link href={`/${locale}/products?category=${category.id}`}>
                {category.name[locale]}
              </Link>
              <span className="mx-2">/</span>
            </>
          ) : null}
          <span className="text-ink">{t(product.name, locale)}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-surface-faint">
            <Image
              src={product.image}
              alt={t(product.name, locale)}
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
              priority
            />
          </div>

          <div>
            <h1 className="mb-3 text-2xl font-semibold leading-relaxed">
              {t(product.name, locale)}
            </h1>

            <div className="mb-4 flex flex-wrap items-center gap-3">
              <div className="flex -space-x-1 space-x-reverse">
                {storeIds.map((storeId) => (
                  <StoreAvatar key={storeId} storeId={storeId} size={28} />
                ))}
              </div>
              <span className="rounded-full bg-surface-soft px-3 py-1 text-sm text-muted">
                {m.fromStores(count)}
              </span>
              <label className="inline-flex items-center gap-2 text-sm text-muted">
                <input type="checkbox" className="accent-primary" />
                {m.compare}
              </label>
            </div>

            <p className="mb-4 text-muted">{t(product.summary, locale)}</p>

            {offer ? (
              <p className="mb-6 text-sm">
                {m.startsFrom}{" "}
                <Price value={range.min} locale={locale} />{" "}
                {m.upTo}{" "}
                <Price value={range.max} locale={locale} />
              </p>
            ) : null}

            <div className="mb-6 flex flex-wrap gap-2 border-b border-line text-sm">
              {[m.prices, m.priceHistory, m.description, m.specifications].map((label, index) => (
                <span
                  key={label}
                  className={`px-3 py-2 ${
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

            <div className="mt-8 overflow-x-auto rounded-xl border border-line">
              <table className="min-w-full text-sm">
                <tbody>
                  {product.specs.map((spec) => (
                    <tr key={spec.label.en} className="border-b border-line last:border-0">
                      <th className="bg-surface-soft px-4 py-3 text-start font-medium text-muted">
                        {t(spec.label, locale)}
                      </th>
                      <td className="px-4 py-3">{t(spec.value, locale)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {similar.length ? (
          <section className="mt-12">
            <h2 className="mb-4 text-xl font-semibold">{m.similar}</h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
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
