import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RashedChat } from "@/components/RashedChat";
import { SampleBanner } from "@/components/SampleBanner";
import type { Locale } from "@/types";

export function SiteShell({
  locale,
  children,
  initialQuery,
}: {
  locale: Locale;
  children: React.ReactNode;
  initialQuery?: string;
}) {
  return (
    <div className="min-h-screen text-ink">
      <SampleBanner locale={locale} />
      <Header locale={locale} initialQuery={initialQuery} />
      <main>{children}</main>
      <Footer locale={locale} />
      <RashedChat locale={locale} />
    </div>
  );
}
