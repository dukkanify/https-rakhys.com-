import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { getMessages, isLocale } from "@/lib/i18n";
import type { Locale } from "@/types";

export default async function PrivacyPage({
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
        <h1 className="mb-6 text-3xl font-semibold text-ink">{m.privacy}</h1>
        <p>
          {locale === "ar"
            ? "نحترم خصوصيتك. نستخدم البيانات اللازمة لتشغيل خدمة مقارنة الأسعار وتحسين التجربة، ولا نبيع بياناتك الشخصية."
            : "We respect your privacy. We use the data needed to run price comparison and improve the experience, and we do not sell your personal data."}
        </p>
      </div>
    </SiteShell>
  );
}
