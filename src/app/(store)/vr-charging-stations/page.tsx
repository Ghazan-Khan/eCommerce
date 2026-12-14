import type { Metadata } from "next";
import { CategoryPage } from "@/components/store/CategoryPage";
import { getProductsByCategory, getCategoryBySlug } from "@/lib/catalog";

export const metadata: Metadata = { title: "VR Charging Stations" };

export default function Page() {
  const cat = getCategoryBySlug("vr-charging-stations");
  return <CategoryPage title="VR Charging Stations" description={cat?.description ?? ""} products={getProductsByCategory("vr-charging-stations")} eyebrow="Category" />;
}