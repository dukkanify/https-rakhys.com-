import Image from "next/image";
import Link from "next/link";
import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/types";

export function Footer({ locale }: { locale: Locale }) {
  const m = getMessages(locale);

  return (
    <footer className="mt-8 bg-[radial-gradient(circle_at_top,rgba(42,222,0,0.16),transparent_40%),linear-gradient(180deg,#0f2a0b,#081806)] text-white">
      <div className="section-shell grid gap-10 py-14 md:grid-cols-5">
        <div className="md:col-span-2">
          <Image
            src="/image/logo.svg"
            alt={m.siteName}
            width={120}
            height={64}
            className="mb-5 brightness-200"
          />
          <p className="max-w-md text-sm leading-8 text-white/70">{m.footerBlurb}</p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-primary">{m.getInfo}</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li><Link href={`/${locale}/about`} className="hover:text-primary">{m.about}</Link></li>
            <li><Link href={`/${locale}/categories`} className="hover:text-primary">{m.categoriesPage}</Link></li>
            <li><Link href={`/${locale}/faq`} className="hover:text-primary">{m.faq}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-primary">{m.customerSupport}</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li><Link href={`/${locale}/contact`} className="hover:text-primary">{m.contact}</Link></li>
            <li dir="ltr">+966 537733764</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-primary">{m.getApp}</h3>
          <div className="flex flex-col gap-2">
            <a
              href="https://apps.apple.com/sa/app/rakhys/id6587583728"
              className="rounded-xl border border-primary/25 px-3 py-2.5 text-sm transition hover:bg-primary hover:text-secondary"
              target="_blank"
              rel="noreferrer"
            >
              App Store
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.nexumind.arkhass"
              className="rounded-xl border border-primary/25 px-3 py-2.5 text-sm transition hover:bg-primary hover:text-secondary"
              target="_blank"
              rel="noreferrer"
            >
              Google Play
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col gap-3 py-4 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-4">
            <Link href={`/${locale}/terms`}>{m.terms}</Link>
            <Link href={`/${locale}/privacy`}>{m.privacy}</Link>
          </div>
          <p>© 2026 NexuMind · {m.company}</p>
        </div>
      </div>
    </footer>
  );
}
