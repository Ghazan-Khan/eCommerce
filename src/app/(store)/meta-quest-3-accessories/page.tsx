import type { Metadata } from "next";
import { CategoryPage } from "@/components/store/CategoryPage";
import { getProductsByCategory, getCategoryBySlug } from "@/lib/catalog";

export const metadata: Metadata = { title: "Meta Quest 3 Accessories" };

export default function Page() {
  const cat = getCategoryBySlug("meta-quest-3-accessories");
  return <CategoryPage title="Meta Quest 3 Accessories" description={cat?.description ?? "Accessories selected for Meta Quest 3 compatibility. Confirm fit before purchase."} products={getProductsByCategory("meta-quest-3-accessories")} eyebrow="Shop by device" />;
}
