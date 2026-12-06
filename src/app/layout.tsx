import type { Metadata } from "next";
import { Readex_Pro } from "next/font/google";
import "./globals.css";

const readex = Readex_Pro({
  subsets: ["latin", "arabic"],
  variable: "--font-readex",
  weight: ["300", "400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "راخص | Rakhys",
    template: "%s | راخص",
  },
  description:
    "راخص | أذكى تطبيق لمقارنة أسعار الإلكترونيات في السعودية من مكان واحد",
  openGraph: {
    images: ["/image/rakhys-og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" suppressHydrationWarning>
      <body className={`${readex.variable} font-readex antialiased`}>{children}</body>
    </html>
  );
}
