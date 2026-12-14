import type { Metadata } from "next";
import { CategoryPage } from "@/components/store/CategoryPage";
import { getBestSellers } from "@/lib/catalog";

export const metadata: Metadata = { title: "Best Sellers" };

export default function Page() {
  return <CategoryPage title="Best Sellers" description="Popular picks VR players choose for comfort, protection, and better gameplay." products={getBestSellers()} eyebrow="Popular" />;
}
