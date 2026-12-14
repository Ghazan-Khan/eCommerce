import type { Metadata } from "next";
import { CategoryPage } from "@/components/store/CategoryPage";
import { getProductsByCategory, getCategoryBySlug } from "@/lib/catalog";

export const metadata: Metadata = { title: "VR Gaming Accessories" };

export default function Page() {
  const cat = getCategoryBySlug("vr-gaming-accessories");
  return <CategoryPage title="VR Gaming Accessories" description={cat?.description ?? ""} products={getProductsByCategory("vr-gaming-accessories")} eyebrow="Category" />;
}