import type { Metadata } from "next";
import { CategoryPage } from "@/components/store/CategoryPage";
import { getProductsByCategory, getCategoryBySlug } from "@/lib/catalog";

export const metadata: Metadata = { title: "VR Controllers & Replacement Parts" };

export default function Page() {
  const cat = getCategoryBySlug("vr-controllers");
  return <CategoryPage title="VR Controllers & Replacement Parts" description={cat?.description ?? ""} products={getProductsByCategory("vr-controllers")} eyebrow="Category" />;
}