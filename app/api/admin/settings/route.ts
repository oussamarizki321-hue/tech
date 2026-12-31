import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { defaultCategories, defaultSettings, normalizeWhatsAppNumber } from "@/lib/demo-products";
import { prisma } from "@/lib/prisma";

const settingsSchema = z.object({
  storeName: z.string().trim().min(2).max(60),
  whatsapp: z.string().trim().regex(/^\+?[0-9]{8,16}$/),
  logo: z.string().max(600),
  favicon: z.string().max(600),
  heroTitle: z.string().trim().min(5).max(180),
  heroSubtitle: z.string().trim().max(250),
  heroBackground: z.string().max(600),
  accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const entries = await prisma.storeSetting.findMany();
    const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });
    const storedSettings = { ...defaultSettings, ...Object.fromEntries(entries.map(({ key, value }: { key: string; value: unknown }) => [key, value])) };
    const settings = {
      ...storedSettings,
      whatsapp: normalizeWhatsAppNumber(storedSettings.whatsapp),
      accentColor: typeof storedSettings.accentColor === "string" && storedSettings.accentColor.toLowerCase() === "#4b8cff"
        ? defaultSettings.accentColor
        : storedSettings.accentColor,
      logo: storedSettings.logo || defaultSettings.logo,
      favicon: storedSettings.favicon || defaultSettings.favicon,
    };
    return NextResponse.json({ settings, categories: categories.length ? categories.map((c: { name: string }) => c.name) : defaultCategories });
  } catch (error) {
    console.error("Could not read admin settings.", error);
    return NextResponse.json({ error: "Could not load settings." }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const parsed = settingsSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid settings." }, { status: 400 });
  await prisma.$transaction(
    Object.entries(parsed.data).map(([key, value]) =>
      prisma.storeSetting.upsert({ where: { key }, update: { value }, create: { key, value } }),
    ),
  );
  return NextResponse.json({ settings: parsed.data });
}
