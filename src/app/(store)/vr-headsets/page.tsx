import type { Metadata } from "next";
import { CategoryPage } from "@/components/store/CategoryPage";
import { getProductsByCategory } from "@/lib/catalog";
import { getCategoryBySlug } from "@/lib/catalog";

export const metadata: Metadata = { title: "VR Headsets" };

export default function Page() {
  const cat = getCategoryBySlug("vr-headsets");
  return <CategoryPage title={cat?.name ?? "VR Headsets"} description={cat?.description ?? ""} products={getProductsByCategory("vr-headsets")} />;
}
