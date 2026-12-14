"use client";
import Link from "next/link";
import { ShoppingBag, Heart } from "lucide-react";
import { useCart } from "@/components/store/CartProvider";
import { useWishlist } from "@/components/store/WishlistProvider";
import { formatPrice } from "@/lib/site";
import type { ProductCardData } from "@/data/catalog";

export function ProductCard({ product }: { product: ProductCardData }) {
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const price = product.salePrice ?? product.price;
  const onSale = product.salePrice != null && product.salePrice < product.price;
  const out = product.stock <= 0;
  const wished = has(product.id);

  return (
    <article className="group surface overflow-hidden flex flex-col h-full hover:border-accent/30 transition-colors">
      <div className="relative aspect-[4/4.6] bg-[#16161b] overflow-hidden">
        <Link href={`/product/${product.slug}`} className="block h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </Link>
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {onSale && <span className="badge">Sale</span>}
          {product.newArrival && <span className="badge badge-muted">New</span>}
          {out && <span className="badge badge-muted">Out of stock</span>}
        </div>
        <button
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggle(product.id)}
          className={`absolute top-3 right-3 h-9 w-9 rounded-full border flex items-center justify-center transition-colors ${wished ? "bg-accent/20 border-accent/40 text-accent-2" : "bg-black/30 border-white/10 text-white/80 hover:text-white hover:border-white/30 backdrop-blur"}`}
        >
          <Heart size={16} fill={wished ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] uppercase tracking-[0.14em] text-muted">{product.brand}</p>
          <p className="text-[11px] text-zinc-500">{product.stock > 0 ? "In stock" : "Unavailable"}</p>
        </div>
        <Link href={`/product/${product.slug}`} className="font-medium text-[15px] leading-snug hover:text-accent-2 transition-colors line-clamp-2">
          {product.name}
        </Link>
        <p className="text-xs text-muted line-clamp-2 leading-relaxed">{product.shortDescription}</p>
        <div className="mt-auto pt-2 flex items-end justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold text-foreground">{formatPrice(price)}</span>
            {onSale && <span className="text-sm text-zinc-500 line-through">{formatPrice(product.price)}</span>}
          </div>
        </div>
        <button
          onClick={() => addItem({ id: product.id, name: product.name, slug: product.slug, price, image: product.image, stock: product.stock })}
          disabled={out}
          className="btn btn-primary w-full mt-1 disabled:opacity-45 disabled:cursor-not-allowed disabled:hover:transform-none"
        >
          <ShoppingBag size={16} /> {out ? "Out of stock" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}
