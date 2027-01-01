import { ProductCatalog } from "@/components/Storefront";
import { getStoreProducts, getStoreSettings } from "@/lib/store-data";

export const dynamic = "force-dynamic";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; offers?: string }>;
}) {
  const [params, products, settings] = await Promise.all([
    searchParams,
    getStoreProducts(),
    getStoreSettings(),
  ]);
  return (
    <ProductCatalog
      key={`${params.q ?? ""}|${params.category ?? ""}|${params.offers ?? ""}`}
      initialProducts={products}
      initialSettings={settings}
      searchParams={params}
    />
  );
}
