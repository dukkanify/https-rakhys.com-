import { products } from "@/data/products";
import { locales } from "@/lib/i18n";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const staticPaths = [
    "",
    "/products",
    "/categories",
    "/stores",
    "/download",
    "/about",
    "/faq",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" || path === "/products" ? "daily" : "weekly",
        priority: path === "" ? 1 : 0.7,
      });
    }

    for (const product of products) {
      entries.push({
        url: `${base}/${locale}/products/${product.slug}`,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 0.8,
      });
    }
  }

  return entries;
}
