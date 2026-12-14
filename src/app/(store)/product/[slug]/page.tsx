import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProducts, getProductBySlug, getProductsByCategory } from "@/lib/catalog";
import { formatPrice, site, absoluteUrl } from "@/lib/site";
import { ProductActions } from "@/components/store/ProductActions";
import { ProductCard } from "@/components/store/ProductCard";
import { Check, Truck, Shield, RotateCcw } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.shortDescription,
    openGraph: { title: p.name, description: p.shortDescription, images: [{ url: p.image }] },
    alternates: { canonical: `/product/${p.slug}` },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const price = product.salePrice ?? product.price;
  const onSale = product.salePrice != null && product.salePrice < product.price;
  const related = getProductsByCategory(product.categorySlug).filter((p) => p.id !== product.id).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    brand: { "@type": "Brand", name: product.brand },
    description: product.description,
    image: product.images,
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/product/${product.slug}`),
      priceCurrency: "PKR",
      price: price,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  return (
    <div className="container-shell py-10 md:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted mb-8 flex flex-wrap items-center gap-2">
        <Link href="/" className="hover:text-foreground">Home</Link><span>/</span>
        <Link href="/shop" className="hover:text-foreground">Shop</Link><span>/</span>
        <Link href={`/${product.categorySlug}`} className="hover:text-foreground capitalize">{product.categorySlug.replace(/-/g, " ")}</Link><span>/</span>
        <span className="text-zinc-300">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10 xl:gap-16">
        <div>
          <div className="aspect-[4/4.5] rounded-2xl overflow-hidden border border-line bg-[#141418]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3 mt-3">
              {product.images.slice(0, 4).map((img, i) => (
                <div key={i} className="aspect-square rounded-lg overflow-hidden border border-line bg-[#141418]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted mb-3">{product.brand}</p>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight mb-4">{product.name}</h1>
          <div className="flex items-baseline gap-3 mb-4">
            <span className="text-2xl font-semibold">{formatPrice(price)}</span>
            {onSale && <span className="text-lg text-zinc-500 line-through">{formatPrice(product.price)}</span>}
            {onSale && <span className="badge">Save {formatPrice(product.price - price)}</span>}
          </div>
          <p className="text-muted leading-relaxed mb-6">{product.shortDescription}</p>

          <div className="mb-6">
            <p className="text-sm font-medium mb-2">Compatibility</p>
            <div className="flex flex-wrap gap-2">
              {product.compatibility.map((c) => (
                <span key={c} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-line text-sm text-zinc-200">
                  <Check size={13} className="text-accent-2" /> {c}
                </span>
              ))}
            </div>
            <p className="text-xs text-muted mt-2">Always confirm compatibility with your exact model before purchase.</p>
          </div>

          <ProductActions product={{ id: product.id, name: product.name, slug: product.slug, price, image: product.image, stock: product.stock }} />

          <div className="mt-8 grid sm:grid-cols-3 gap-4 pt-6 border-t border-line">
            <div className="flex gap-3"><Truck size={18} className="text-accent-2 shrink-0 mt-0.5" /><div><p className="text-sm font-medium">Delivery across Pakistan</p><p className="text-xs text-muted mt-0.5">See shipping policy for details.</p></div></div>
            <div className="flex gap-3"><RotateCcw size={18} className="text-accent-2 shrink-0 mt-0.5" /><div><p className="text-sm font-medium">Clear returns</p><p className="text-xs text-muted mt-0.5">Review our returns policy.</p></div></div>
            <div className="flex gap-3"><Shield size={18} className="text-accent-2 shrink-0 mt-0.5" /><div><p className="text-sm font-medium">Secure checkout</p><p className="text-xs text-muted mt-0.5">Encrypted payment handling.</p></div></div>
          </div>
        </div>
      </div>

      <div className="mt-14 grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="surface p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-4">Product details</h2>
          <p className="text-muted leading-relaxed whitespace-pre-line">{product.description}</p>
          <p className="text-xs text-zinc-500 mt-6">Note: {site.name} is an independent retailer and is not affiliated with or endorsed by Meta Platforms, Inc. Brand names are used for compatibility reference only.</p>
        </div>
        <div className="surface p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-4">Specifications</h2>
          <dl className="space-y-3">
            {Object.entries(product.specs).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 text-sm border-b border-line pb-3 last:border-0 last:pb-0">
                <dt className="text-muted">{k}</dt>
                <dd className="text-foreground text-right">{v}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 text-sm border-b border-line pb-3">
              <dt className="text-muted">SKU</dt><dd className="text-foreground">{product.sku}</dd>
            </div>
            {product.warranty && <div className="flex justify-between gap-4 text-sm"><dt className="text-muted">Warranty</dt><dd className="text-foreground text-right">{product.warranty}</dd></div>}
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="section-title mb-8">Related products</h2>
          <div className="grid-products">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
