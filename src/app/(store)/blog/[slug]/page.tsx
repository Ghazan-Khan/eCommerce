import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPostBySlug } from "@/data/posts";

type Props = { params: Promise<{ slug: string }> };
export async function generateStaticParams(){ return posts.map(p=>({slug:p.slug})); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const p = getPostBySlug(slug); if(!p) return {};
  return { title: p.title, description: p.excerpt, openGraph: { title: p.title, description: p.excerpt, images:[{url:p.image}], type: "article" } };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params; const post = getPostBySlug(slug); if(!post) notFound();
  const paragraphs = post.content.split("\n\n");
  return (
    <div className="container-shell py-10 md:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-muted mb-6 flex items-center gap-2"><Link href="/" className="hover:text-foreground">Home</Link><span>/</span><Link href="/blog" className="hover:text-foreground">Blog</Link><span>/</span><span className="text-zinc-300">{post.title}</span></nav>
      <article className="max-w-3xl">
        <p className="eyebrow mb-3">{post.category}</p>
        <h1 className="section-title mb-4">{post.title}</h1>
        <p className="text-muted mb-6">{post.excerpt}</p>
        <p className="text-xs text-zinc-500 mb-8">{new Date(post.date).toLocaleDateString("en-PK", { year:"numeric", month:"long", day:"numeric" })} ? VR Store Editorial</p>
        <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-line bg-[#16161b] mb-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>
        <div className="space-y-5 text-zinc-300 leading-8">
          {paragraphs.map((para, i) => {
            if (para.startsWith("## ")) return <h2 key={i} className="text-2xl font-semibold text-foreground pt-2">{para.replace("## ","")}</h2>;
            if (para.includes("\n- ") || para.startsWith("- ")) {
              const items = para.split("\n").map(l=>l.replace(/^[-\d.]+\s*/,"").trim()).filter(Boolean);
              return <ul key={i} className="list-disc pl-6 space-y-2">{items.map((it, j)=><li key={j}>{it}</li>)}</ul>;
            }
            if (/^\d\. /.test(para)) {
              const items = para.split("\n").map(l=>l.replace(/^\d+\.\s*/,"").trim()).filter(Boolean);
              return <ol key={i} className="list-decimal pl-6 space-y-2">{items.map((it,j)=><li key={j}>{it}</li>)}</ol>;
            }
            return <p key={i}>{para}</p>;
          })}
        </div>
        <div className="mt-10 p-6 surface">
          <p className="font-semibold mb-2">Looking for compatible accessories?</p>
          <p className="text-muted text-sm mb-4">Browse our Meta Quest collections and confirm compatibility on each product page.</p>
          <div className="flex gap-3 flex-wrap"><Link href="/meta-quest-3-accessories" className="btn btn-primary">Quest 3 accessories</Link><Link href="/meta-quest-3s-accessories" className="btn btn-secondary">Quest 3S accessories</Link></div>
        </div>
      </article>
    </div>
  );
}
