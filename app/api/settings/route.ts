import { NextResponse } from "next/server";
import { defaultSettings, normalizeWhatsAppNumber } from "@/lib/demo-products";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const entries = await prisma.storeSetting.findMany();
    const storedSettings = { ...defaultSettings, ...Object.fromEntries(entries.map(({ key, value }: { key: string; value: unknown }) => [key, value])) };
    const settings = {
      ...storedSettings,
      whatsapp: normalizeWhatsAppNumber(storedSettings.whatsapp),
      accentColor: typeof storedSettings.accentColor === "string" && storedSettings.accentColor.toLowerCase() === "#4b8cff"
        ? defaultSettings.accentColor
        : storedSettings.accentColor,
    };
    return NextResponse.json({
      ...settings,
      logo: settings.logo || defaultSettings.logo,
      favicon: settings.favicon || defaultSettings.favicon,
    });
  } catch (error) {
    console.error("Could not read store settings; using defaults.", error);
    return NextResponse.json(defaultSettings);
  }
}
