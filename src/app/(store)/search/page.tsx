import { Suspense } from "react";
import type { Metadata } from "next";
import ShopClient from "../shop/ShopClient";

export const metadata: Metadata = { title: "Search" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  return (
    <Suspense fallback={<div className="container-shell py-16 text-muted">Loading...</div>}>
      <ShopClient initialQuery={q || ""} title={q ? `Search results for "${q}"` : "Search products"} description="Find VR headsets, accessories, and gear by name, category, or compatibility." />
    </Suspense>
  );
}
