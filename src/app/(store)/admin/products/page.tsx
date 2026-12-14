import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const user = await getSession();
  if (!user || user.role !== "ADMIN") redirect("/account");
  const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" }, include: { category: true } });
  return (
    <div className="container-shell py-10 md:py-14">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <p className="eyebrow mb-3">Admin</p>
          <h1 className="section-title">Products</h1>
        </div>
        <Link href="/admin" className="btn btn-secondary">Back to dashboard</Link>
      </div>
      <div className="surface p-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-muted border-b border-line">
            <th className="py-2 pr-3 font-medium">Name</th><th className="py-2 pr-3 font-medium">SKU</th><th className="py-2 pr-3 font-medium">Category</th><th className="py-2 pr-3 font-medium">Price</th><th className="py-2 pr-3 font-medium">Stock</th><th className="py-2 font-medium">Status</th>
          </tr></thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-b border-line last:border-0">
                <td className="py-3 pr-3 font-medium">{p.name}<div className="text-xs text-muted">{p.slug}</div></td>
                <td className="py-3 pr-3 text-muted">{p.sku}</td>
                <td className="py-3 pr-3 text-muted">{p.category.name}</td>
                <td className="py-3 pr-3">{formatPrice(p.salePrice ?? p.price)}</td>
                <td className="py-3 pr-3">{p.stock}</td>
                <td className="py-3"><span className="badge badge-muted">{p.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
