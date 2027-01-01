import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { isPrismaKnownError, prisma } from "@/lib/prisma";
import { isValidImageReference } from "@/lib/store-data";

const schema = z.object({
  name: z.string().trim().min(2).max(160),
  brand: z.string().trim().min(1).max(100),
  category: z.string().trim().min(1).max(100),
  processor: z.string().max(160).default(""),
  ram: z.string().max(80).default(""),
  storage: z.string().max(100).default(""),
  graphics: z.string().max(160).default(""),
  display: z.string().max(160).default(""),
  price: z.number().int().min(0),
  oldPrice: z.number().int().min(0).nullable().default(null),
  stock: z.number().int().min(0),
  available: z.boolean().default(true),
  featured: z.boolean().default(false),
  badge: z.string().max(40).nullable().default(null),
  description: z.string().trim().min(5).max(4000),
  image: z.string().trim().min(1).max(2000).refine(isValidImageReference, { message: "Enter a valid image URL or upload an image." }),
});

export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await context.params;
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid product." }, { status: 400 });
  try {
    const product = await prisma.product.update({ where: { id }, data: { ...parsed.data, demo: false } });
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${product.slug}`);
    return NextResponse.json(product);
  } catch (error: unknown) {
    if (isPrismaKnownError(error, "P2025")) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }
    console.error("Could not update product.", error);
    return NextResponse.json({ error: "Could not update product." }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await context.params;
  try {
    await prisma.product.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath("/products/[slug]", "page");
    return NextResponse.json({ ok: true });
  } catch (error: unknown) {
    if (isPrismaKnownError(error, "P2025")) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }
    console.error("Could not delete product.", error);
    return NextResponse.json({ error: "Could not delete product." }, { status: 500 });
  }
}
