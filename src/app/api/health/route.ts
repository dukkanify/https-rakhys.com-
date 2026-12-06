import { NextResponse } from "next/server";
import { products } from "@/data/products";
import { stores } from "@/data/stores";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "rakhys",
    products: products.length,
    stores: stores.length,
    database: Boolean(process.env.DATABASE_URL?.trim()),
    sampleData: true,
    time: new Date().toISOString(),
  });
}
