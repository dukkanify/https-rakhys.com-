import { notFound } from "next/navigation";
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

        <form className="space-y-4 rounded-2xl border border-line p-6 shadow-card">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">{m.name}</span>
            <input required className="w-full rounded-lg border border-line-input px-3 py-2" />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">{m.email}</span>
            <input type="email" required className="w-full rounded-lg border border-line-input px-3 py-2" />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">{m.mobile}</span>
            <input className="w-full rounded-lg border border-line-input px-3 py-2" />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">{m.message}</span>
            <textarea required rows={5} className="w-full rounded-lg border border-line-input px-3 py-2" />
          </label>
          <button
            type="submit"
            className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-white hover:bg-primary-hover"
          >
            {m.send}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted" dir="ltr">
          +966 537733764
        </p>
      </div>
    </SiteShell>
  );
}
