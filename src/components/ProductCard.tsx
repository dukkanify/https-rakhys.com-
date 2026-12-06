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
      className="group relative flex w-full flex-col overflow-hidden rounded-lg border border-line bg-white p-2 shadow-card transition hover:-translate-y-0.5 hover:shadow-md"
    >
      {discount > 0 ? (
        <span className="absolute start-2 top-2 z-10 rounded bg-primary px-1.5 py-0.5 text-xs font-semibold text-white">
          {discount}%
        </span>
      ) : null}

      <div className="relative mb-2 aspect-square overflow-hidden rounded-md bg-surface-faint">
        <Image
          src={product.image}
          alt={t(product.name, locale)}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="(max-width:768px) 50vw, 200px"
        />
      </div>

      <div className="mb-2 flex items-center gap-1.5">
        <div className="flex -space-x-1 space-x-reverse">
          {storeIds.map((storeId) => (
            <StoreAvatar key={storeId} storeId={storeId} />
          ))}
        </div>
        <span className="rounded-full bg-surface-soft px-2 py-0.5 text-[11px] text-muted-soft">
          {m.fromStores(count)}
        </span>
      </div>

      <h3 className="mb-2 line-clamp-2 min-h-[2.5rem] text-sm font-normal text-ink">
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

      <div className="mt-2 flex items-center gap-2 text-xs text-muted">
        <span className="inline-flex h-4 w-4 items-center justify-center rounded border border-line" />
        {m.compare}
      </div>
    </Link>
  );
}
