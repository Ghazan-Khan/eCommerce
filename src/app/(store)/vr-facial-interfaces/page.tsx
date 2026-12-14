import type { Metadata } from "next";
import { CategoryPage } from "@/components/store/CategoryPage";
import { getProductsByCategory, getCategoryBySlug } from "@/lib/catalog";

export const metadata: Metadata = { title: "VR Facial Interfaces" };

export default function Page() {
  const cat = getCategoryBySlug("vr-facial-interfaces");
  return <CategoryPage title="VR Facial Interfaces" description={cat?.description ?? ""} products={getProductsByCategory("vr-facial-interfaces")} eyebrow="Category" />;
}