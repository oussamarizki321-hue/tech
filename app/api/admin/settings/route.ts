import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { defaultSettings } from "@/lib/demo-products";
import { prisma } from "@/lib/prisma";
import { getStoreCategories, isValidImageReference, normalizeStoreSettings } from "@/lib/store-data";

export const dynamic = "force-dynamic";

const imageUrlSchema = z
  .string()
  .trim()
  .max(2000)
  .refine(isValidImageReference, { message: "Enter a valid image URL (https://...) or upload an image." });

const settingsSchema = z.object({
  storeName: z.string().trim().min(2).max(60),
  whatsapp: z.string().trim().regex(/^\+?[0-9]{8,16}$/),
  logo: imageUrlSchema,
  favicon: imageUrlSchema,
  heroTitle: z.string().trim().min(5).max(180),
  heroSubtitle: z.string().trim().max(250),
  heroBackground: imageUrlSchema,
  accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const entries = await prisma.storeSetting.findMany();
    const raw = Object.fromEntries(entries.map(({ key, value }: { key: string; value: unknown }) => [key, value]));
    const settings = normalizeStoreSettings(raw);
    const categories = await getStoreCategories();
    return NextResponse.json(
      { settings, categories },
      { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } },
    );
  } catch (error) {
    console.error("Could not read admin settings.", error);
    return NextResponse.json({ error: "Could not load settings." }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const parsed = settingsSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid settings." }, { status: 400 });
  }

  const normalized = normalizeStoreSettings({
    ...parsed.data,
    logo: parsed.data.logo || defaultSettings.logo,
    favicon: parsed.data.favicon || defaultSettings.favicon,
    heroBackground: parsed.data.heroBackground || defaultSettings.heroBackground,
  });

  try {
    await prisma.$transaction(
      Object.entries(normalized).map(([key, value]) =>
        prisma.storeSetting.upsert({ where: { key }, update: { value }, create: { key, value } }),
      ),
    );
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath("/products/[slug]", "page");
    return NextResponse.json(
      { settings: normalized },
      { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } },
    );
  } catch (error) {
    console.error("Could not save admin settings.", error);
    return NextResponse.json({ error: "Could not save settings." }, { status: 500 });
  }
}
