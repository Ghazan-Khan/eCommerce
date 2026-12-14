import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/data/posts";

export const metadata: Metadata = { title: "VR Technology Blog", description: "Guides, comparisons, and tips for Meta Quest and VR accessories." };

export default function BlogPage() {
  return (
    <div className="container-shell py-10 md:py-14">
      <div className="max-w-3xl mb-10">
        <p className="eyebrow mb-3">Learn</p>
        <h1 className="section-title mb-4">VR guides & insights</h1>
        <p className="text-muted">Practical advice on Meta Quest accessories, setup, care, and buying decisions.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {posts.map((p) => (
          <article key={p.slug} className="surface overflow-hidden group">
            <Link href={`/blog/${p.slug}`} className="block aspect-[16/9] bg-[#16161b] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500" loading="lazy" />
            </Link>
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-accent-2 mb-2">{p.category}</p>
              <h2 className="text-xl font-semibold leading-snug mb-2"><Link href={`/blog/${p.slug}`} className="hover:text-accent-2 transition-colors">{p.title}</Link></h2>
              <p className="text-muted text-sm leading-relaxed mb-4">{p.excerpt}</p>
              <p className="text-xs text-zinc-500">{new Date(p.date).toLocaleDateString("en-PK", { year:"numeric", month:"long", day:"numeric" })}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
