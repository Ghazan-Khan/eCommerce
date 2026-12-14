import type { Metadata } from "next";
import { CategoryPage } from "@/components/store/CategoryPage";
import { getDeals } from "@/lib/catalog";

export const metadata: Metadata = { title: "Deals & Offers" };

export default function Page() {
  return <CategoryPage title="Deals & Offers" description="Current discounts on selected VR accessories. Limited availability — prices and stock may change." products={getDeals()} eyebrow="Save" />;
}
