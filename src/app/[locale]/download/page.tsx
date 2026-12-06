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
      <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-line bg-white p-8 text-center shadow-card">
          <Image
            src="/image/logo.svg"
            alt={m.siteName}
            width={120}
            height={64}
            className="mx-auto mb-4"
          />
          <h1 className="mb-2 text-2xl font-semibold">{m.downloadTitle}</h1>
          <p className="mb-6 text-muted">{m.downloadHint}</p>
          <div className="flex flex-col gap-3">
            <a
              href="https://apps.apple.com/sa/app/rakhys/id6587583728"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-ink px-4 py-3 text-white"
            >
              App Store
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.nexumind.arkhass"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-ink px-4 py-3 text-white"
            >
              Google Play
            </a>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
