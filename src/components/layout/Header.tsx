"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, Search, ShoppingBag, Heart, User, X, ChevronDown, Phone } from "lucide-react";
import { useCart } from "@/components/store/CartProvider";
import { useWishlist } from "@/components/store/WishlistProvider";
import { categoryNav, mainNav } from "@/lib/navigation";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/site";
import { useRouter } from "next/navigation";

export function Header() {
  const { count, setOpen, open: cartOpen } = useCart();
  const { count: wishCount } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const router = useRouter();

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const term = q.trim();
    if (!term) return;
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[#0f0f13] border-b border-line text-[12px] text-muted">
        <div className="container-shell flex items-center justify-between gap-4 py-2">
          <p className="hidden sm:block">Free delivery on orders over {formatPrice(15000)} in Pakistan <span className="text-zinc-600">(see shipping policy)</span></p>
          <p className="sm:hidden">Premium VR accessories in Pakistan</p>
          <div className="flex items-center gap-4">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
              <Phone size={13} /> <span className="hidden md:inline">{site.phone}</span><span className="md:hidden">Support</span>
            </a>
            <Link href="/order-tracking" className="hover:text-foreground transition-colors">Track order</Link>
          </div>
        </div>
      </div>

      <div className="bg-background/92 backdrop-blur-xl border-b border-line">
        <div className="container-shell flex items-center justify-between gap-4 h-16 md:h-[72px]">
          <div className="flex items-center gap-3">
            <button aria-label="Open menu" className="lg:hidden p-2 -ml-2 text-muted hover:text-foreground" onClick={() => setMobileOpen(true)}>
              <Menu size={22} />
            </button>
            <Link href="/" className="flex items-center gap-2.5 group" aria-label={`${site.name} home`}>
              <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 border border-accent/30 text-accent font-bold text-sm tracking-tight group-hover:bg-accent/25 transition-colors">
                VR
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-semibold tracking-[0.12em] text-[15px] text-foreground">VR STORE</span>
                <span className="text-[9px] tracking-[0.22em] text-muted uppercase mt-1 hidden sm:block">Virtual Reality</span>
              </span>
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            <div className="relative group">
              <Link href="/shop" className="px-3 py-2 text-sm text-zinc-300 hover:text-foreground inline-flex items-center gap-1.5 transition-colors">
                Shop <ChevronDown size={14} className="text-muted group-hover:rotate-180 transition-transform" />
              </Link>
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200">
                <div className="w-[680px] rounded-2xl border border-line bg-[#121216] shadow-2xl shadow-black/40 p-6 grid grid-cols-2 gap-2">
                  <div className="col-span-2 mb-2 flex items-end justify-between">
                    <div>
                      <p className="eyebrow mb-2">Browse categories</p>
                      <p className="text-sm text-muted">Find the right accessory for your headset.</p>
                    </div>
                    <Link href="/shop" className="text-sm text-accent-2 hover:text-accent transition-colors">Shop all &rarr;</Link>
                  </div>
                  {categoryNav.map((c) => (
                    <Link key={c.href} href={c.href} className="rounded-lg p-3 hover:bg-white/[0.04] transition-colors group/item">
                      <p className="text-sm font-medium text-zinc-200 group-hover/item:text-foreground">{c.label}</p>
                      <p className="text-xs text-muted mt-1 leading-relaxed">{c.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {mainNav.filter((n) => n.label !== "Shop").map((n) => (
              <Link key={n.href} href={n.href} className="px-3 py-2 text-sm text-zinc-300 hover:text-foreground transition-colors">{n.label}</Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button aria-label="Search" onClick={() => setSearchOpen(!searchOpen)} className="p-2.5 text-muted hover:text-foreground transition-colors">
              <Search size={20} />
            </button>
            <Link href="/account" aria-label="Account" className="hidden sm:inline-flex p-2.5 text-muted hover:text-foreground transition-colors">
              <User size={20} />
            </Link>
            <Link href="/wishlist" aria-label="Wishlist" className="hidden sm:inline-flex relative p-2.5 text-muted hover:text-foreground transition-colors">
              <Heart size={20} />
              {wishCount > 0 && <span className="absolute top-1 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center">{wishCount}</span>}
            </Link>
            <button aria-label="Open cart" onClick={() => setOpen(true)} className="relative p-2.5 text-muted hover:text-foreground transition-colors">
              <ShoppingBag size={20} />
              {count > 0 && <span className="absolute top-1 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center">{count}</span>}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-line bg-[#0e0e12]">
            <div className="container-shell py-4">
              <form onSubmit={submitSearch} className="flex gap-3">
                <label htmlFor="site-search" className="sr-only">Search products</label>
                <div className="relative flex-1">
                  <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                  <input id="site-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search headsets, straps, cases..." className="input pl-10" autoFocus />
                </div>
                <button type="submit" className="btn btn-primary">Search</button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button aria-label="Close menu" className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-[min(340px,88vw)] bg-[#111115] border-r border-line p-5 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <span className="font-semibold tracking-[0.12em] text-sm">VR STORE</span>
              <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="p-2 text-muted hover:text-foreground"><X size={20} /></button>
            </div>
            <form onSubmit={submitSearch} className="mb-6">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search products..." className="input pl-9 py-2.5 text-sm" />
              </div>
            </form>
            <nav className="flex flex-col" aria-label="Mobile">
              {mainNav.map((n) => (
                <Link key={n.href} href={n.href} onClick={() => setMobileOpen(false)} className="py-3 border-b border-line text-[15px] text-zinc-200">{n.label}</Link>
              ))}
              <p className="eyebrow mt-6 mb-3">Categories</p>
              {categoryNav.map((c) => (
                <Link key={c.href} href={c.href} onClick={() => setMobileOpen(false)} className="py-2.5 text-sm text-muted hover:text-foreground">{c.label}</Link>
              ))}
              <div className="mt-6 pt-4 border-t border-line flex flex-col gap-3">
                <Link href="/account" onClick={()=>setMobileOpen(false)} className="text-sm text-zinc-300 inline-flex items-center gap-2"><User size={16}/> Account</Link>
                <Link href="/wishlist" onClick={()=>setMobileOpen(false)} className="text-sm text-zinc-300 inline-flex items-center gap-2"><Heart size={16}/> Wishlist ({wishCount})</Link>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Cart drawer */}
      {cartOpen ? <CartDrawer onClose={() => setOpen(false)} /> : null}
    </header>
  );
}

function CartDrawer({ onClose }: { onClose: () => void }) {
  const { items, removeItem, updateQty, subtotal } = useCart();
  return (
    <div className="fixed inset-0 z-[70]">
      <button aria-label="Close cart" className="absolute inset-0 bg-black/60" onClick={onClose} />
      <aside className="absolute right-0 top-0 bottom-0 w-[min(420px,94vw)] bg-[#111115] border-l border-line flex flex-col" aria-label="Shopping cart">
        <div className="flex items-center justify-between p-5 border-b border-line">
          <h2 className="font-semibold text-lg">Your cart</h2>
          <button aria-label="Close cart" onClick={onClose} className="p-2 text-muted hover:text-foreground"><X size={20} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="text-center py-14">
              <ShoppingBag size={40} className="mx-auto text-zinc-700 mb-4" />
              <p className="text-muted mb-5">Your cart is empty.</p>
              <Link href="/shop" onClick={onClose} className="btn btn-primary">Start shopping</Link>
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4">
                  <div className="w-20 h-20 rounded-lg bg-surface-soft border border-line overflow-hidden shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/product/${item.slug}`} onClick={onClose} className="text-sm font-medium hover:text-accent-2 line-clamp-2">{item.name}</Link>
                    <p className="text-sm text-muted mt-1">{formatPrice(item.price)}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="inline-flex items-center border border-line rounded-md">
                        <button aria-label="Decrease quantity" className="px-2 py-1 text-muted hover:text-foreground" onClick={() => updateQty(item.id, item.quantity - 1)}>-</button>
                        <span className="px-2 text-sm min-w-[28px] text-center">{item.quantity}</span>
                        <button aria-label="Increase quantity" className="px-2 py-1 text-muted hover:text-foreground" onClick={() => updateQty(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-xs text-muted hover:text-red-400 underline">Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {items.length > 0 && (
          <div className="border-t border-line p-5 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">Subtotal</span>
              <span className="font-semibold text-base">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-muted">Shipping and taxes calculated at checkout.</p>
            <Link href="/checkout" onClick={onClose} className="btn btn-primary w-full">Checkout</Link>
            <Link href="/cart" onClick={onClose} className="btn btn-secondary w-full">View cart</Link>
          </div>
        )}
      </aside>
    </div>
  );
}

