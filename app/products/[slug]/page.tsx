import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/Storefront";
import { StoreProduct, demoProducts } from "@/lib/demo-products";
import { prisma } from "@/lib/prisma";
import { getStoreSettings } from "@/lib/store-data";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let product: StoreProduct | null = demoProducts.find((item) => item.slug === slug) ?? null;
  try {
    product = ((await prisma.product.findUnique({ where: { slug } })) as StoreProduct | null) ?? product;
  } catch (error) {
    console.error("Could not look up product; checking the bundled demo catalog.", error);
  }
  if (!product) notFound();
  const settings = await getStoreSettings();
  return <ProductDetail product={product} initialSettings={settings} />;
}
