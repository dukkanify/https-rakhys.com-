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
  const storeIds = [...new Set(product.offers.map((item) => item.storeId))].slice(0, 3);

  return (
    <Link
      href={`/${locale}/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line/70 bg-white transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lift"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-soft">
        <Image
          src={product.image}
          alt={t(product.name, locale)}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(max-width:768px) 50vw, 220px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-80" />
        {discount > 0 ? (
          <span
            dir="ltr"
            className="absolute start-3 top-3 rounded-lg bg-primary px-2 py-1 text-xs font-bold text-secondary"
          >
            -{discount}%
          </span>
        ) : null}
        <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-lg bg-white/90 px-2 py-1 text-[11px] font-medium text-secondary backdrop-blur">
          <span className="flex -space-x-1 space-x-reverse">
            {storeIds.map((storeId) => (
              <StoreAvatar key={storeId} storeId={storeId} size={16} />
            ))}
          </span>
          {m.fromStores(count)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <h3 className="line-clamp-2 min-h-[2.6rem] text-sm font-medium leading-6 text-ink">
          {t(product.name, locale)}
        </h3>
        {offer ? (
          <div className="mt-3 space-y-1">
            <Price value={offer.price} locale={locale} />
            {offer.originalPrice ? (
              <div>
                <Price value={offer.originalPrice} locale={locale} size="sm" muted strike />
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </Link>
  );
}
