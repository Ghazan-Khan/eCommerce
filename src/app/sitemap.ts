import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { products, categories } from "@/data/catalog";
import { posts } from "@/data/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const staticPages = ["","/shop","/new-arrivals","/best-sellers","/deals","/about","/contact","/faq","/shipping-policy","/returns-policy","/privacy-policy","/terms","/warranty-policy","/affiliate-disclosure","/blog","/blog/meta-quest-guides","/blog/vr-accessories-buying-guides","/blog/vr-product-comparisons","/blog/vr-troubleshooting","/blog/vr-gaming-setup-guides","/order-tracking","/wishlist","/cart"].map(p => ({ url: base + p, changeFrequency: "weekly" as const, priority: p===""?1:0.7 }));
  const catPages = categories.map(c => ({ url: `${base}/${c.slug}`, changeFrequency: "weekly" as const, priority: 0.8 }));
  const productPages = products.map(p => ({ url: `${base}/product/${p.slug}`, changeFrequency: "weekly" as const, priority: 0.8 }));
  const postPages = posts.map(p => ({ url: `${base}/blog/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.6 }));
  return [...staticPages, ...catPages, ...productPages, ...postPages];
}
