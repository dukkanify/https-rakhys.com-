import Image from "next/image";
import Link from "next/link";
import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/types";

export function Footer({ locale }: { locale: Locale }) {
  const m = getMessages(locale);

  return (
    <footer className="mt-16 bg-gradient-to-b from-footer to-[#061208] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-5">
        <div className="md:col-span-1">
          <Image
            src="/image/logo.svg"
            alt={m.siteName}
            width={120}
            height={64}
            className="mb-4 brightness-200"
          />
          <p className="text-sm leading-7 text-white/75">{m.footerBlurb}</p>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-primary">{m.getInfo}</h3>
          <ul className="space-y-2 text-sm text-white/75">
            <li><Link href={`/${locale}/about`} className="hover:text-primary">{m.about}</Link></li>
            <li><Link href={`/${locale}/categories`} className="hover:text-primary">{m.categoriesPage}</Link></li>
            <li><Link href={`/${locale}/faq`} className="hover:text-primary">{m.faq}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-primary">{m.customerSupport}</h3>
          <ul className="space-y-2 text-sm text-white/75">
            <li><Link href={`/${locale}/contact`} className="hover:text-primary">{m.contact}</Link></li>
            <li dir="ltr">+966 537733764</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-primary">{m.shopWithUs}</h3>
          <ul className="space-y-2 text-sm text-white/75">
            <li><Link href={`/${locale}`} className="hover:text-primary">{m.offers}</Link></li>
            <li><Link href={`/${locale}/stores`} className="hover:text-primary">{m.stores}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-primary">{m.getApp}</h3>
          <div className="flex flex-col gap-2">
            <a
              href="https://apps.apple.com/sa/app/rakhys/id6587583728"
              className="rounded-md border border-primary/30 px-3 py-2 text-sm transition hover:bg-primary hover:text-secondary"
              target="_blank"
              rel="noreferrer"
            >
              App Store
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.nexumind.arkhass"
              className="rounded-md border border-primary/30 px-3 py-2 text-sm transition hover:bg-primary hover:text-secondary"
              target="_blank"
              rel="noreferrer"
            >
              Google Play
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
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
