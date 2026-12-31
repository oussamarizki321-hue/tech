import { ProductCatalog } from "@/components/Storefront";
import { demoProducts } from "@/lib/demo-products";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; offers?: string }>;
}) {
  const params = await searchParams;
  return <ProductCatalog initialProducts={demoProducts} searchParams={params} />;
}
