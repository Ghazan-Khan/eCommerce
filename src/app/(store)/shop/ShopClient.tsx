"use client";
import { useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ProductCard } from "@/components/store/ProductCard";
import { filterProducts } from "@/lib/catalog";
import { categories } from "@/data/catalog";
import { SlidersHorizontal, X } from "lucide-react";

const devices = ["Meta Quest 3", "Meta Quest 3S"];

export default function ShopClient({ initialQuery = "", initialCategory = "", initialDevice = "", title = "Shop All Products", description = "Premium VR accessories and essentials. Filter by device, category, and price to find the right fit." }: { initialQuery?: string; initialCategory?: string; initialDevice?: string; title?: string; description?: string; }) {
  const sp = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(initialQuery || sp.get("q") || "");
  const [category, setCategory] = useState(initialCategory || sp.get("category") || "");
  const [device, setDevice] = useState(initialDevice || sp.get("device") || "");
  const [sort, setSort] = useState(sp.get("sort") || "featured");
  const [availability, setAvailability] = useState(sp.get("availability") || "");
  const [min, setMin] = useState(sp.get("min") || "");
  const [max, setMax] = useState(sp.get("max") || "");
  const [mobileFilters, setMobileFilters] = useState(false);

  const products = useMemo(() => filterProducts({
    q: q || undefined,
    category: category || undefined,
    device: device || undefined,
    min: min ? Number(min) : undefined,
    max: max ? Number(max) : undefined,
    availability: availability || undefined,
    sort,
  }), [q, category, device, sort, availability, min, max]);

  const clear = () => { setQ(""); setCategory(""); setDevice(""); setSort("featured"); setAvailability(""); setMin(""); setMax(""); router.push("/shop"); };

  const filters = (
    <div className="space-y-6">
      <div>
        <label className="label" htmlFor="q">Search</label>
        <input id="q" className="input" value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search products..." />
      </div>
      <div>
        <label className="label" htmlFor="category">Category</label>
        <select id="category" className="input" value={category} onChange={(e)=>setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c)=><option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="device">Device compatibility</label>
        <select id="device" className="input" value={device} onChange={(e)=>setDevice(e.target.value)}>
          <option value="">All devices</option>
          {devices.map((d)=><option key={d} value={d}>{d}</option>)}
        </select>
      </div>
      <div>
        <p className="label">Price range (PKR)</p>
        <div className="flex gap-2">
          <input className="input" type="number" min="0" placeholder="Min" value={min} onChange={(e)=>setMin(e.target.value)} />
          <input className="input" type="number" min="0" placeholder="Max" value={max} onChange={(e)=>setMax(e.target.value)} />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="availability">Availability</label>
        <select id="availability" className="input" value={availability} onChange={(e)=>setAvailability(e.target.value)}>
          <option value="">All</option>
          <option value="in-stock">In stock</option>
          <option value="out-of-stock">Out of stock</option>
        </select>
      </div>
      <button onClick={clear} className="btn btn-secondary w-full">Clear filters</button>
    </div>
  );

  return (
    <div className="container-shell py-10 md:py-14">
      <div className="mb-8">
        <p className="eyebrow mb-3">Catalog</p>
        <h1 className="section-title mb-3">{title}</h1>
        <p className="text-muted max-w-2xl">{description}</p>
      </div>

      <div className="flex items-center justify-between gap-4 mb-6">
        <p className="text-sm text-muted">{products.length} product{products.length === 1 ? "" : "s"}</p>
        <div className="flex items-center gap-3">
          <button className="lg:hidden btn btn-secondary py-2 px-3" onClick={()=>setMobileFilters(true)}><SlidersHorizontal size={16}/> Filters</button>
          <label className="sr-only" htmlFor="sort">Sort by</label>
          <select id="sort" className="input w-auto py-2.5" value={sort} onChange={(e)=>setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="popularity">Popularity</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-8">
        <aside className="hidden lg:block surface p-5 h-fit sticky top-24">
          <h2 className="font-semibold mb-5">Filters</h2>
          {filters}
        </aside>
        <div>
          {products.length === 0 ? (
            <div className="surface p-10 text-center">
              <p className="text-lg font-medium mb-2">No products match your filters</p>
              <p className="text-muted mb-5">Try adjusting or clearing filters.</p>
              <button onClick={clear} className="btn btn-primary">Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>

      {mobileFilters && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button className="absolute inset-0 bg-black/60" aria-label="Close filters" onClick={()=>setMobileFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-[min(360px,92vw)] bg-[#111115] border-l border-line p-5 overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold">Filters</h2>
              <button aria-label="Close" onClick={()=>setMobileFilters(false)} className="p-2 text-muted"><X size={20}/></button>
            </div>
            {filters}
          </div>
        </div>
      )}
    </div>
  );
}
