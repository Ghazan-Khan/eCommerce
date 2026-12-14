import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/data/posts";

export const metadata: Metadata = { title: "VR Product Comparisons", description: "Side-by-side comparisons to help you understand tradeoffs between VR accessories and setups." };

export default function Page() {
  const filtered = posts.filter((p) => p.category === "VR Product Comparisons" || p.category.toLowerCase().includes("compar"));
  const list = filtered.length ? filtered : posts;
  return (
    <div className="container-shell py-10 md:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-muted mb-6 flex items-center gap-2"><Link href="/" className="hover:text-foreground">Home</Link><span>/</span><Link href="/blog" className="hover:text-foreground">Blog</Link><span>/</span><span className="text-zinc-300">
VR Product Comparisons
</span></nav>
      <div className="max-w-3xl mb-10">
        <p className="eyebrow mb-3">VR Blog</p>
        <h1 className="section-title mb-4">
VR Product Comparisons
</h1>
        <p className="text-muted">
Side-by-side comparisons to help you understand tradeoffs between VR accessories and setups.
</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {list.map((p) => (
          <article key={p.slug} className="surface overflow-hidden group">
            <Link href={'/blog/' + p.slug} className="block aspect-[16/9] bg-[#16161b] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500" loading="lazy" />
            </Link>
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-accent-2 mb-2">{p.category}</p>
              <h2 className="text-xl font-semibold leading-snug mb-2"><Link href={'/blog/' + p.slug} className="hover:text-accent-2 transition-colors">{p.title}</Link></h2>
              <p className="text-muted text-sm leading-relaxed">{p.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
