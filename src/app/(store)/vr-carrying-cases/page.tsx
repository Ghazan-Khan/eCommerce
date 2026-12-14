import type { Metadata } from "next";
import { CategoryPage } from "@/components/store/CategoryPage";
import { getProductsByCategory, getCategoryBySlug } from "@/lib/catalog";

export const metadata: Metadata = { title: "VR Carrying Cases" };

export default function Page() {
  const cat = getCategoryBySlug("vr-carrying-cases");
  return <CategoryPage title="VR Carrying Cases" description={cat?.description ?? ""} products={getProductsByCategory("vr-carrying-cases")} eyebrow="Category" />;
}