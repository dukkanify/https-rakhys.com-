import Image from "next/image";
import Link from "next/link";
import { Price } from "@/components/Price";
import { StoreAvatar } from "@/components/StoreAvatar";
import { bestOffer, discountPercent, storeCount } from "@/lib/format";
import { getMessages, t } from "@/lib/i18n";
import type { Locale, Product } from "@/types";

export function ProductCard({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  const m = getMessages(locale);
  const offer = bestOffer(product);
  const count = storeCount(product);
  const discount = offer ? discountPercent(offer) : 0;
  const storeIds = [...new Set(product.offers.map((item) => item.storeId))].slice(0, 4);

  return (
    <Link
      href={`/${locale}/products/${product.slug}`}
      className="group relative flex w-full flex-col overflow-hidden rounded-xl border border-line bg-white p-2.5 shadow-card transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-brand"
    >
      {discount > 0 ? (
        <span className="absolute start-2.5 top-2.5 z-10 rounded-md bg-secondary px-1.5 py-0.5 text-xs font-semibold text-primary">
          {discount}%
        </span>
      ) : null}

      <div className="relative mb-3 aspect-square overflow-hidden rounded-lg bg-surface-faint">
        <Image
          src={product.image}
          alt={t(product.name, locale)}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width:768px) 50vw, 200px"
        />
      </div>

      <div className="mb-2 flex items-center gap-1.5">
        <div className="flex -space-x-1 space-x-reverse">
          {storeIds.map((storeId) => (
            <StoreAvatar key={storeId} storeId={storeId} />
          ))}
        </div>
        <span className="rounded-md bg-surface-soft px-2 py-0.5 text-[11px] text-muted">
          {m.fromStores(count)}
        </span>
      </div>

      <h3 className="mb-2 line-clamp-2 min-h-[2.5rem] text-sm font-medium text-ink">
        {t(product.name, locale)}
      </h3>

      {offer ? (
        <div className="mt-auto space-y-1">
          <Price value={offer.price} locale={locale} />
          {offer.originalPrice ? (
            <div>
              <Price value={offer.originalPrice} locale={locale} size="sm" muted strike />
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="mt-3 flex items-center gap-2 text-xs text-muted">
        <span className="inline-flex h-4 w-4 items-center justify-center rounded border border-line group-hover:border-primary" />
        {m.compare}
      </div>
    </Link>
  );
}
