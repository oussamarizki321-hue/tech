import { NextRequest, NextResponse } from "next/server";
import { demoProducts } from "@/lib/demo-products";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get("q")?.trim().toLowerCase();
  try {
    const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
    return NextResponse.json({ products: search ? products.filter((p: { name: string; brand: string; category: string; processor: string }) => `${p.name} ${p.brand} ${p.category} ${p.processor}`.toLowerCase().includes(search)) : products });
  } catch (error) {
    console.error("Could not read the product database; showing the bundled demo catalog.", error);
    return NextResponse.json({
      products: search
        ? demoProducts.filter((p) => `${p.name} ${p.brand} ${p.category} ${p.processor}`.toLowerCase().includes(search))
        : demoProducts,
    });
  }
}
