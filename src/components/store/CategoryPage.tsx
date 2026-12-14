import { ProductCard } from "./ProductCard";
import type { ProductCardData } from "@/data/catalog";
import Link from "next/link";

export function CategoryPage({
  title,
  description,
  products,
  eyebrow = "Category",
}: {
  title: string;
  description: string;
  products: ProductCardData[];
  eyebrow?: string;
}) {
  return (
    <div className="container-shell py-10 md:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-muted mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <span className="text-zinc-300">{title}</span>
      </nav>
      <div className="max-w-3xl mb-10">
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h1 className="section-title mb-4">{title}</h1>
        <p className="text-muted leading-relaxed">{description}</p>
      </div>
      {products.length === 0 ? (
        <div className="surface p-10 text-center">
          <p className="text-lg font-medium mb-2">No products found</p>
          <p className="text-muted mb-5">Check back soon or browse all products.</p>
          <Link href="/shop" className="btn btn-primary">Shop all products</Link>
        </div>
      ) : (
        <div className="grid-products">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
