import { NextResponse } from "next/server";
import { defaultCategories } from "@/lib/demo-products";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });
    return NextResponse.json({ categories: categories.length ? categories.map((category: { name: string }) => category.name) : defaultCategories });
  } catch (error) {
    console.error("Could not read store categories; using defaults.", error);
    return NextResponse.json({ categories: defaultCategories });
  }
}
