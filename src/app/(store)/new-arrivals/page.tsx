import type { Metadata } from "next";
import { CategoryPage } from "@/components/store/CategoryPage";
import { getNewArrivals } from "@/lib/catalog";

export const metadata: Metadata = { title: "New Arrivals" };

export default function Page() {
  return <CategoryPage title="New Arrivals" description="The latest VR accessories and essentials added to our catalog." products={getNewArrivals()} eyebrow="Fresh gear" />;
}
