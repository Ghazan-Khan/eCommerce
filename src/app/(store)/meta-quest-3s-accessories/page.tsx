import type { Metadata } from "next";
import { CategoryPage } from "@/components/store/CategoryPage";
import { getProductsByCategory, getCategoryBySlug } from "@/lib/catalog";

export const metadata: Metadata = { title: "Meta Quest 3S Accessories" };

export default function Page() {
  const cat = getCategoryBySlug("meta-quest-3s-accessories");
  return <CategoryPage title="Meta Quest 3S Accessories" description={cat?.description ?? "Accessories selected for Meta Quest 3S compatibility. Confirm fit before purchase."} products={getProductsByCategory("meta-quest-3s-accessories")} eyebrow="Shop by device" />;
}
