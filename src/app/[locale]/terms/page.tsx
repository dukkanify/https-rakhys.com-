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
      <div className="section-shell max-w-3xl py-12 leading-8 text-muted">
        <p className="section-kicker">{m.siteName}</p>
        <h1 className="section-title mb-6">{m.terms}</h1>
        <div className="surface-panel p-6 md:p-8">
          <p>
            {locale === "ar"
              ? "باستخدام راخص فإنك توافق على أن المنصة أداة لمقارنة الأسعار وليست طرفًا في عملية البيع بينك وبين المتاجر."
              : "By using Rakhys you agree that the platform is a price-comparison tool and is not a party to the purchase between you and the stores."}
          </p>
        </div>
      </div>
    </SiteShell>
  );
}
