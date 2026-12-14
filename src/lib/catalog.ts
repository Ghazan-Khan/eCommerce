import { products, categories } from "@/data/catalog";

export function getAllProducts() {
  return products;
}
export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug) || null;
}
export function getProductsByCategory(slug: string) {
  return products.filter((p) => p.categorySlug === slug);
}
export function getProductsByDevice(device: string) {
  const d = device.toLowerCase();
  return products.filter((p) => p.compatibility.some((c) => c.toLowerCase().includes(d)));
}
export function getFeaturedProducts() {
  return products.filter((p) => p.featured).slice(0, 8);
}
export function getBestSellers() {
  return products.filter((p) => p.bestSeller).slice(0, 8);
}
export function getNewArrivals() {
  return products.filter((p) => p.newArrival).slice(0, 8);
}
export function getDeals() {
  return products.filter((p) => p.salePrice && p.salePrice < p.price);
}
export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug) || null;
}
export function searchProducts(q: string) {
  const s = q.toLowerCase().trim();
  if (!s) return [];
  return products.filter((p) =>
    [p.name, p.brand, p.shortDescription, p.description, p.categorySlug, ...p.compatibility].join(" ").toLowerCase().includes(s)
  );
}
export function filterProducts(opts: {
  q?: string; category?: string; device?: string; min?: number; max?: number; availability?: string; sort?: string;
}) {
  let list = [...products];
  if (opts.q) list = searchProducts(opts.q);
  if (opts.category) list = list.filter((p) => p.categorySlug === opts.category);
  if (opts.device) {
    const d = opts.device.toLowerCase();
    list = list.filter((p) => p.compatibility.some((c) => c.toLowerCase().includes(d)));
  }
  if (opts.min != null) list = list.filter((p) => (p.salePrice ?? p.price) >= opts.min!);
  if (opts.max != null) list = list.filter((p) => (p.salePrice ?? p.price) <= opts.max!);
  if (opts.availability === "in-stock") list = list.filter((p) => p.stock > 0);
  if (opts.availability === "out-of-stock") list = list.filter((p) => p.stock <= 0);
  switch (opts.sort) {
    case "price-asc": list.sort((a,b)=>(a.salePrice??a.price)-(b.salePrice??b.price)); break;
    case "price-desc": list.sort((a,b)=>(b.salePrice??b.price)-(a.salePrice??a.price)); break;
    case "newest": list.sort((a,b)=>Number(b.newArrival)-Number(a.newArrival)); break;
    case "popularity": list.sort((a,b)=>Number(b.bestSeller)-Number(a.bestSeller)); break;
    default: list.sort((a,b)=>Number(b.featured)-Number(a.featured));
  }
  return list;
}
