import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { getMessages, isLocale } from "@/lib/i18n";
import type { Locale } from "@/types";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const m = getMessages(locale);

  const content =
    locale === "ar"
      ? {
          intro:
            "في راخص نؤمن أن اتخاذ قرار شراء الأجهزة الإلكترونية يجب أن يكون أذكى وأسرع. لذلك أنشأنا منصة سعودية مبتكرة لمقارنة أسعار الإلكترونيات من أشهر المتاجر الإلكترونية في السعودية والخليج.",
          goals: [
            "العثور على أفضل العروض والخصومات.",
            "مقارنة الأسعار والمواصفات بدقة وشفافية.",
            "توفير الوقت والمال عبر جمع كل الخيارات في مكان واحد.",
          ],
          features: [
            "كتالوج شامل للمنتجات مع تحديثات يومية للأسعار.",
            "واجهة مستخدم سلسة تجعل مقارنة المنتجات في غاية البساطة.",
            "مساعد تسوق ذكي يعتمد على الذكاء الاصطناعي.",
            "تغطية واسعة لأشهر المتاجر الإلكترونية في السعودية والخليج.",
          ],
        }
      : {
          intro:
            "At Rakhys we believe buying electronics should be smarter and faster. We built a Saudi platform to compare electronics prices across the top stores in Saudi Arabia and the Gulf.",
          goals: [
            "Find the best offers and discounts.",
            "Compare prices and specs with transparency.",
            "Save time and money by gathering every option in one place.",
          ],
          features: [
            "A comprehensive catalog with daily price updates.",
            "A smooth interface that makes product comparison simple.",
            "An AI shopping assistant for tailored recommendations.",
            "Broad coverage of popular online stores in Saudi Arabia and the Gulf.",
          ],
        };

  return (
    <SiteShell locale={locale}>
      <div className="section-shell max-w-3xl py-12">
        <p className="section-kicker">{m.siteName}</p>
        <h1 className="section-title mb-6">{m.about}</h1>
        <p className="mb-8 leading-8 text-muted">{content.intro}</p>

        <div className="surface-panel mb-6 p-6">
          <h2 className="mb-4 text-xl font-semibold text-secondary">
            {locale === "ar" ? "هدفنا" : "Our goal"}
          </h2>
          <ul className="space-y-3 text-muted">
            {content.goals.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="surface-panel p-6">
          <h2 className="mb-4 text-xl font-semibold text-secondary">
            {locale === "ar" ? "الميزات" : "Features"}
          </h2>
          <ul className="space-y-3 text-muted">
            {content.features.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SiteShell>
  );
}
