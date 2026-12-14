import { Suspense } from "react";
import type { Metadata } from "next";
import ShopClient from "./ShopClient";

export const metadata: Metadata = {
  title: "Shop VR Accessories",
  description: "Browse premium Meta Quest and VR accessories. Filter by device, category, and price.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container-shell py-16 text-muted">Loading products...</div>}>
      <ShopClient />
    </Suspense>
  );
}
