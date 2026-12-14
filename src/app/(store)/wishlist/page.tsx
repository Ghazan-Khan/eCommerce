"use client";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlist } from "@/components/store/WishlistProvider";
import { getAllProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/store/ProductCard";

export default function WishlistPage() {
  const { ids } = useWishlist();
  const products = getAllProducts().filter((p) => ids.includes(p.id));
  return (
    <div className="container-shell py-10 md:py-14">
      <p className="eyebrow mb-3">Saved items</p>
      <h1 className="section-title mb-8">Your wishlist</h1>
      {products.length === 0 ? (
        <div className="surface p-12 text-center max-w-xl">
          <Heart size={44} className="mx-auto text-zinc-700 mb-4" />
          <p className="text-lg font-medium mb-2">No saved products yet</p>
          <p className="text-muted mb-6">Save accessories you love and come back anytime.</p>
          <Link href="/shop" className="btn btn-primary">Browse products</Link>
        </div>
      ) : (
        <div className="grid-products">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </div>
  );
}
