"use client";
import Link from "next/link";
import { Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/store/CartProvider";
import { formatPrice } from "@/lib/site";

export default function CartPage() {
  const { items, removeItem, updateQty, subtotal, clear } = useCart();
  const shipping = subtotal >= 15000 || subtotal === 0 ? 0 : 500;
  const total = subtotal + shipping;
  return (
    <div className="container-shell py-10 md:py-14">
      <p className="eyebrow mb-3">Shopping cart</p>
      <h1 className="section-title mb-8">Your cart</h1>
      {items.length === 0 ? (
        <div className="surface p-12 text-center max-w-xl">
          <ShoppingBag size={44} className="mx-auto text-zinc-700 mb-4" />
          <p className="text-lg font-medium mb-2">Your cart is empty</p>
          <p className="text-muted mb-6">Discover premium VR accessories built for your setup.</p>
          <Link href="/shop" className="btn btn-primary">Shop products</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">
          <div className="surface overflow-hidden">
            <div className="hidden md:grid grid-cols-[1fr_140px_140px_40px] gap-4 px-6 py-4 border-b border-line text-xs uppercase tracking-[0.14em] text-muted">
              <span>Product</span><span>Quantity</span><span>Total</span><span></span>
            </div>
            <ul>
              {items.map((item) => (
                <li key={item.id} className="grid md:grid-cols-[1fr_140px_140px_40px] gap-4 items-center px-6 py-5 border-b border-line last:border-0">
                  <div className="flex gap-4 items-center">
                    <div className="w-20 h-20 rounded-lg bg-[#16161b] border border-line overflow-hidden shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <Link href={`/product/${item.slug}`} className="font-medium hover:text-accent-2 transition-colors">{item.name}</Link>
                      <p className="text-sm text-muted mt-1">{formatPrice(item.price)}</p>
                    </div>
                  </div>
                  <div className="inline-flex items-center border border-line rounded-md w-fit">
                    <button aria-label="Decrease quantity" className="px-3 py-2 text-muted hover:text-foreground" onClick={() => updateQty(item.id, item.quantity - 1)}>-</button>
                    <span className="px-2 text-sm min-w-[32px] text-center">{item.quantity}</span>
                    <button aria-label="Increase quantity" className="px-3 py-2 text-muted hover:text-foreground" onClick={() => updateQty(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
                  <button aria-label="Remove item" onClick={() => removeItem(item.id)} className="text-muted hover:text-red-400 justify-self-start md:justify-self-end"><Trash2 size={18} /></button>
                </li>
              ))}
            </ul>
            <div className="px-6 py-4 flex justify-between">
              <Link href="/shop" className="text-sm text-muted hover:text-foreground">Continue shopping</Link>
              <button onClick={clear} className="text-sm text-muted hover:text-red-400">Clear cart</button>
            </div>
          </div>

          <div className="surface p-6">
            <h2 className="font-semibold text-lg mb-5">Order summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-muted">Shipping</span><span>{shipping === 0 ? <span className="text-green-400">Free</span> : formatPrice(shipping)}</span></div>
              <p className="text-xs text-muted">Free delivery on orders over {formatPrice(15000)} within Pakistan.</p>
              <div className="border-t border-line pt-3 flex justify-between font-semibold text-base"><span>Total</span><span>{formatPrice(total)}</span></div>
            </div>
            <Link href="/checkout" className="btn btn-primary w-full mt-6">Proceed to checkout <ArrowRight size={16} /></Link>
            <p className="text-xs text-muted mt-4 text-center">Taxes included where applicable. Final shipping calculated at checkout.</p>
          </div>
        </div>
      )}
    </div>
  );
}
