import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { getMessages, isLocale } from "@/lib/i18n";
import type { Locale } from "@/types";

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const m = getMessages(locale);

  return (
    <SiteShell locale={locale}>
      <div className="mx-auto max-w-3xl px-4 py-10 leading-8 text-muted">
        <h1 className="mb-6 text-3xl font-semibold text-ink">{m.terms}</h1>
        <p>
          {locale === "ar"
            ? "باستخدام راخص فإنك توافق على أن المنصة أداة لمقارنة الأسعار وليست طرفًا في عملية البيع بينك وبين المتاجر."
            : "By using Rakhys you agree that the platform is a price-comparison tool and is not a party to the purchase between you and the stores."}
        </p>
      </div>
    </SiteShell>
  );
}
