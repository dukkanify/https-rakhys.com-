import { Price } from "@/components/Price";
import { StoreAvatar } from "@/components/StoreAvatar";
import { getStore } from "@/data/stores";
import { bestOffer, discountPercent } from "@/lib/format";
import { getMessages, t } from "@/lib/i18n";
import type { Locale, Product } from "@/types";

export function OfferList({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  const m = getMessages(locale);
  const winner = bestOffer(product);
  const offers = [...product.offers].sort((a, b) => {
    if (a.available !== b.available) return a.available ? -1 : 1;
    return a.price - b.price;
  });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-secondary">{m.prices}</h2>
        <span className="rounded-xl bg-primary-soft px-3 py-1 text-xs font-medium text-secondary">
          {m.availableNow}
        </span>
      </div>

      {offers.map((offer) => {
        const store = getStore(offer.storeId);
        const isBest =
          winner &&
          offer.storeId === winner.storeId &&
          offer.available &&
          offer.price === winner.price;
        const discount = discountPercent(offer);

        return (
          <a
            key={`${offer.storeId}-${offer.price}-${offer.available}`}
            href={offer.url}
            target="_blank"
            rel="noreferrer"
            className={`flex flex-col gap-3 rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:border-primary hover:shadow-lift md:flex-row md:items-center md:justify-between ${
              offer.available
                ? isBest
                  ? "border-primary/40 bg-primary-soft/40"
                  : "border-line/80 bg-white"
                : "border-line bg-surface-faint opacity-70"
            }`}
          >
            <div className="flex items-start gap-3">
              <StoreAvatar storeId={offer.storeId} size={36} />
              <div>
                <p className="font-semibold text-ink">
                  {store ? t(store.name, locale) : offer.storeId}
                </p>
                <p className="mt-1 line-clamp-2 text-sm text-muted">
                  {offer.title ? t(offer.title, locale) : t(product.name, locale)}
                </p>
                {!offer.available ? (
                  <p className="mt-1 text-xs font-medium text-red-500">{m.unavailable}</p>
                ) : null}
              </div>
            </div>

            <div className="flex items-center gap-3 md:flex-col md:items-end">
              {isBest ? (
                <span className="rounded-lg bg-primary px-2.5 py-1 text-xs font-semibold text-secondary">
                  {m.bestPrice}
                </span>
              ) : discount > 0 ? (
                <span dir="ltr" className="text-xs text-muted-soft">
                  -{discount}%
                </span>
              ) : null}
              <Price value={offer.price} locale={locale} size="lg" />
              {offer.originalPrice ? (
                <Price value={offer.originalPrice} locale={locale} size="sm" muted strike />
              ) : null}
            </div>
          </a>
        );
      })}
    </div>
  );
}
