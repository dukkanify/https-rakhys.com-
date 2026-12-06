import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { getMessages, isLocale } from "@/lib/i18n";
import type { Locale } from "@/types";

const faqs = {
  ar: [
    {
      q: "ما هو راخص ولماذا استخدمه؟",
      a: "راخص منصة سعودية ذكية لمقارنة أسعار الأجهزة الإلكترونية من متاجر موثوقة مثل نون وأمازون وإكسترا وجرير.",
    },
    {
      q: "هل الأسعار في راخص دقيقة ومحدثة؟",
      a: "نعم، نحدّث الأسعار يوميًا من المتاجر المعتمدة لتعكس أحدث العروض وقت البحث.",
    },
    {
      q: "هل أستطيع الشراء مباشرة من راخص؟",
      a: "راخص لا يبيع المنتجات بنفسه. تقارن الأسعار ثم تكمل الشراء من المتجر.",
    },
    {
      q: "هل راخص مجاني؟",
      a: "الخدمة الأساسية مجانية 100% للمستخدمين الأفراد.",
    },
  ],
  en: [
    {
      q: "What is Rakhys and why use it?",
      a: "Rakhys is a Saudi platform for comparing electronics prices across trusted stores like Noon, Amazon, Extra and Jarir.",
    },
    {
      q: "Are prices accurate and up to date?",
      a: "Yes. We refresh prices daily from trusted stores so comparisons reflect the latest offers.",
    },
    {
      q: "Can I buy directly from Rakhys?",
      a: "Rakhys does not sell products. Compare prices, then complete the purchase at the store.",
    },
    {
      q: "Is Rakhys free?",
      a: "The core service is 100% free for individual users.",
    },
  ],
};

export default async function FaqPage({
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
      <div className="section-shell max-w-3xl py-12">
        <p className="section-kicker">{m.siteName}</p>
        <h1 className="section-title mb-8">{m.faq}</h1>
        <div className="space-y-3">
          {faqs[locale].map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-line/70 bg-white/80 p-5 shadow-card open:border-primary/30"
            >
              <summary className="cursor-pointer list-none font-semibold text-secondary">
                {item.q}
              </summary>
              <p className="mt-3 leading-7 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
