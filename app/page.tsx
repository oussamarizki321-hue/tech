import { Storefront } from "@/components/Storefront";
import { getStoreCategories, getStoreProducts, getStoreSettings } from "@/lib/store-data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [products, categories, settings] = await Promise.all([
    getStoreProducts(),
    getStoreCategories(),
    getStoreSettings(),
  ]);
  return (
    <Storefront
      initialProducts={products}
      initialCategories={categories}
      initialSettings={settings}
    />
  );
}
