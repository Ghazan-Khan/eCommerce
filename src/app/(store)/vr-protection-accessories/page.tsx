import type { Metadata } from "next";
import { CategoryPage } from "@/components/store/CategoryPage";
import { getProductsByCategory, getCategoryBySlug } from "@/lib/catalog";

export const metadata: Metadata = { title: "VR Protection Accessories" };

export default function Page() {
  const cat = getCategoryBySlug("vr-protection-accessories");
  return <CategoryPage title="VR Protection Accessories" description={cat?.description ?? ""} products={getProductsByCategory("vr-protection-accessories")} eyebrow="Category" />;
}