import { NextRequest, NextResponse } from "next/server";
import { getStoreProducts } from "@/lib/store-data";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get("q")?.trim().toLowerCase();
  const products = await getStoreProducts();
  const filtered = search
    ? products.filter((p) =>
        `${p.name} ${p.brand} ${p.category} ${p.processor}`.toLowerCase().includes(search),
      )
    : products;
  return NextResponse.json(
    { products: filtered },
    { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } },
  );
}
