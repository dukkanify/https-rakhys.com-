import { Riyal } from "@/components/Riyal";
import { formatPrice } from "@/lib/format";
import type { Locale } from "@/types";

export function Price({
  value,
  locale,
  size = "md",
  muted = false,
  strike = false,
}: {
  value: number;
  locale: Locale;
  size?: "sm" | "md" | "lg";
  muted?: boolean;
  strike?: boolean;
}) {
  const sizeClass =
    size === "lg"
      ? "text-2xl font-bold"
      : size === "sm"
        ? "text-xs"
        : "text-base font-bold";

  return (
    <span
      className={`inline-flex items-center gap-1 ${sizeClass} ${
        muted ? "text-muted-soft" : "text-ink"
      } ${strike ? "line-through" : ""}`}
    >
      <Riyal className={size === "sm" ? "h-3 w-3" : size === "lg" ? "h-5 w-5" : "h-3.5 w-3.5"} />
      {formatPrice(value, locale)}
    </span>
  );
}
