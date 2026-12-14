"use client";
import { useState } from "react";
import { ShoppingBag, Heart, Minus, Plus, Check } from "lucide-react";
import { useCart } from "./CartProvider";
import { useWishlist } from "./WishlistProvider";
import { formatPrice } from "@/lib/site";

export function ProductActions({ product }: { product: { id: string; name: string; slug: string; price: number; image: string; stock: number } }) {
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const wished = has(product.id);
  const out = product.stock <= 0;

  const onAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="inline-flex items-center border border-line rounded-lg bg-[#101014]">
          <button aria-label="Decrease quantity" className="h-11 w-11 flex items-center justify-center text-muted hover:text-foreground" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus size={16} /></button>
          <span className="w-10 text-center text-sm font-medium">{qty}</span>
          <button aria-label="Increase quantity" className="h-11 w-11 flex items-center justify-center text-muted hover:text-foreground" onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}><Plus size={16} /></button>
        </div>
        <p className="text-sm text-muted">{out ? "Currently unavailable" : `${product.stock} in stock`}</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <button onClick={onAdd} disabled={out} className="btn btn-primary flex-1 disabled:opacity-45 disabled:cursor-not-allowed">
          {added ? <><Check size={16} /> Added to cart</> : <><ShoppingBag size={16} /> Add to cart</>}
        </button>
        <button onClick={() => toggle(product.id)} className="btn btn-secondary">
          <Heart size={16} fill={wished ? "currentColor" : "none"} className={wished ? "text-accent-2" : ""} />
          {wished ? "Saved" : "Save to wishlist"}
        </button>
      </div>
      <p className="text-xs text-muted">Price: {formatPrice(product.price)} each. Shipping calculated at checkout.</p>
    </div>
  );
}
