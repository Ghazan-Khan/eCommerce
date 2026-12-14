import type { Metadata } from "next";
import { CategoryPage } from "@/components/store/CategoryPage";
import { getProductsByCategory, getCategoryBySlug } from "@/lib/catalog";

export const metadata: Metadata = { title: "VR Head Straps" };

export default function Page() {
  const cat = getCategoryBySlug("vr-head-straps");
  return <CategoryPage title="VR Head Straps" description={cat?.description ?? ""} products={getProductsByCategory("vr-head-straps")} eyebrow="Category" />;
}