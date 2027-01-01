import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isValidImageReference } from "@/lib/store-data";

export const dynamic = "force-dynamic";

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

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const products = await prisma.product.findMany({ orderBy: { updatedAt: "desc" } });
    const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });
    return NextResponse.json({ products, categories: categories.map((category: { name: string }) => category.name) });
  } catch (error) {
    console.error("Could not load dashboard products.", error);
    return NextResponse.json({ error: "Could not load products. Check the database connection." }, { status: 500 });
  }
}

function slugify(value: string) {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
}

export async function POST(request: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid product." }, { status: 400 });
  const data = parsed.data;
  const base = slugify(data.name) || crypto.randomUUID();
  let slug = base;
  let suffix = 2;
  while (await prisma.product.findUnique({ where: { slug } })) slug = `${base}-${suffix++}`;
  const product = await prisma.product.create({ data: { ...data, slug, demo: false } });
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/products/[slug]", "page");
  return NextResponse.json(product, { status: 201 });
}
