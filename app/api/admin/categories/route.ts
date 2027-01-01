import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { isPrismaKnownError, prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const parsed = z.object({ name: z.string().trim().min(2).max(100) }).safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Enter a category name." }, { status: 400 });
  try {
    const category = await prisma.category.create({ data: { name: parsed.data.name } });
    revalidatePath("/");
    revalidatePath("/products");
    return NextResponse.json(category, { status: 201 });
  } catch (error: unknown) {
    if (isPrismaKnownError(error, "P2002")) {
      return NextResponse.json({ error: "That category already exists." }, { status: 409 });
    }
    console.error("Could not create category.", error);
    return NextResponse.json({ error: "Could not create category." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const name = request.nextUrl.searchParams.get("name");
  if (!name) return NextResponse.json({ error: "Category name is required." }, { status: 400 });
  const inUse = await prisma.product.count({ where: { category: name } });
  if (inUse) return NextResponse.json({ error: "Move or delete products in this category first." }, { status: 409 });
  try {
    await prisma.category.delete({ where: { name } });
    revalidatePath("/");
    revalidatePath("/products");
    return NextResponse.json({ ok: true });
  } catch (error: unknown) {
    if (isPrismaKnownError(error, "P2025")) {
      return NextResponse.json({ error: "Category not found." }, { status: 404 });
    }
    console.error("Could not delete category.", error);
    return NextResponse.json({ error: "Could not delete category." }, { status: 500 });
  }
}
