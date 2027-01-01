import { NextResponse } from "next/server";
import { getStoreCategories } from "@/lib/store-data";

export const dynamic = "force-dynamic";

export async function GET() {
  const categories = await getStoreCategories();
  return NextResponse.json(
    { categories },
    { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } },
  );
}
