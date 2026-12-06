import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { getMessages, isLocale } from "@/lib/i18n";
import type { Locale } from "@/types";

export default async function DownloadPage({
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
      <div className="section-shell flex min-h-[60vh] items-center justify-center py-16">
        <div className="w-full max-w-md rounded-3xl border border-line/70 bg-white/90 p-8 text-center shadow-lift backdrop-blur">
          <Image
            src="/image/logo.svg"
            alt={m.siteName}
            width={120}
            height={64}
            className="mx-auto mb-5"
          />
          <p className="section-kicker">{m.siteName}</p>
          <h1 className="mb-2 text-2xl font-semibold text-secondary">{m.downloadTitle}</h1>
          <p className="mb-7 text-muted">{m.downloadHint}</p>
          <div className="flex flex-col gap-3">
            <a
              href="https://apps.apple.com/sa/app/rakhys/id6587583728"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-secondary px-4 py-3.5 font-semibold text-primary transition hover:bg-ink"
            >
              App Store
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.nexumind.arkhass"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-line bg-white px-4 py-3.5 font-semibold text-secondary transition hover:border-primary"
            >
              Google Play
            </a>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
