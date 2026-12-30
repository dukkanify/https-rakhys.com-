import { NextResponse } from "next/server";
import { categories } from "@/data/categories";
import { categoryCounts, products } from "@/data/products";
import { stores } from "@/data/stores";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "rakhys",
    products: products.length,
    categories: categories.length,
    categoryCounts,
    stores: stores.length,
    database: Boolean(process.env.DATABASE_URL?.trim()),
    sampleData: true,
    time: new Date().toISOString(),
  });
}
