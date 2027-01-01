import {
  defaultCategories,
  defaultSettings,
  demoProducts,
  normalizeWhatsAppNumber,
  StoreProduct,
} from "@/lib/demo-products";
import { prisma } from "@/lib/prisma";

export type StoreSettings = typeof defaultSettings;

export function isValidImageReference(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function normalizeStoreSettings(raw: Record<string, unknown>): StoreSettings {
  const merged = { ...defaultSettings, ...raw };
  const rawAccent = typeof merged.accentColor === "string" ? merged.accentColor : defaultSettings.accentColor;
  const accentColor =
    rawAccent.toLowerCase() === "#4b8cff" || !/^#[0-9a-fA-F]{6}$/.test(rawAccent)
      ? defaultSettings.accentColor
      : rawAccent;

  return {
    storeName:
      typeof merged.storeName === "string" && merged.storeName.trim()
        ? merged.storeName.trim()
        : defaultSettings.storeName,
    whatsapp: normalizeWhatsAppNumber(merged.whatsapp),
    logo:
      typeof merged.logo === "string" && merged.logo.trim()
        ? merged.logo.trim()
        : defaultSettings.logo,
    favicon:
      typeof merged.favicon === "string" && merged.favicon.trim()
        ? merged.favicon.trim()
        : defaultSettings.favicon,
    heroTitle:
      typeof merged.heroTitle === "string" && merged.heroTitle.trim()
        ? merged.heroTitle.trim()
        : defaultSettings.heroTitle,
    heroSubtitle:
      typeof merged.heroSubtitle === "string"
        ? merged.heroSubtitle.trim()
        : defaultSettings.heroSubtitle,
    heroBackground:
      typeof merged.heroBackground === "string" && merged.heroBackground.trim()
        ? merged.heroBackground.trim()
        : defaultSettings.heroBackground,
    accentColor,
  };
}

export async function getStoreSettings(): Promise<StoreSettings> {
  try {
    const entries = await prisma.storeSetting.findMany();
    const raw = Object.fromEntries(
      entries.map(({ key, value }: { key: string; value: unknown }) => [key, value]),
    );
    return normalizeStoreSettings(raw);
  } catch (error) {
    console.error("Could not read store settings; using defaults.", error);
    return defaultSettings;
  }
}

export async function getStoreProducts(): Promise<StoreProduct[]> {
  try {
    const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
    return products.length ? (products as StoreProduct[]) : demoProducts;
  } catch (error) {
    console.error("Could not read product database; using demo catalog.", error);
    return demoProducts;
  }
}

export async function getStoreCategories(): Promise<string[]> {
  try {
    const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });
    return categories.length
      ? categories.map((c: { name: string }) => c.name)
      : defaultCategories;
  } catch (error) {
    console.error("Could not read store categories; using defaults.", error);
    return defaultCategories;
  }
}
