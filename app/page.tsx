import { Storefront } from "@/components/Storefront";
import { demoProducts } from "@/lib/demo-products";

export default function Home() {
  return <Storefront initialProducts={demoProducts} />;
}
