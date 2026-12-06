import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { SiteShell } from "@/components/SiteShell";
import { getMessages, isLocale } from "@/lib/i18n";
import type { Locale } from "@/types";

export default async function ContactPage({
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
      <div className="mx-auto max-w-xl px-4 py-10">
        <h1 className="mb-2 text-3xl font-semibold">{m.contact}</h1>
        <p className="mb-2 text-lg">{m.contactTitle}</p>
        <p className="mb-8 text-muted">{m.contactHint}</p>
        <ContactForm locale={locale} />
        <p className="mt-6 text-center text-sm text-muted" dir="ltr">
          +966 537733764
        </p>
      </div>
    </SiteShell>
  );
}
