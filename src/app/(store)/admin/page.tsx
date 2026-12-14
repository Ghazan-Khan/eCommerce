import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/site";
import { OrderStatusSelect } from "@/components/admin/OrderStatusSelect";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getSession();
  if (!user || user.role !== "ADMIN") redirect("/account");

  const [productCount, orderCount, customerCount, recentOrders, products] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 10, include: { items: true } }),
    prisma.product.findMany({ orderBy: { createdAt: "desc" }, take: 20, include: { category: true } }),
  ]);
  const revenue = recentOrders.reduce((n,o)=>n + (o.paymentStatus === "PAID" || o.paymentStatus === "COD_PENDING" ? o.total : 0), 0);

  return (
    <div className="container-shell py-10 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="eyebrow mb-3">Admin</p>
          <h1 className="section-title">Dashboard</h1>
          <p className="text-muted mt-2">Manage products, orders, and store content. Signed in as {user.email}.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/orders" className="btn btn-primary">Manage orders</Link>
          <Link href="/admin/products" className="btn btn-secondary">Products</Link>
          <Link href="/admin/messages" className="btn btn-secondary">Messages</Link>
          <Link href="/shop" className="btn btn-secondary">View store</Link>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Products", value: String(productCount) },
          { label: "Orders", value: String(orderCount) },
          { label: "Customers", value: String(customerCount) },
          { label: "Recent order value", value: formatPrice(revenue) },
        ].map((s) => (
          <div key={s.label} className="surface p-5">
            <p className="text-sm text-muted mb-1">{s.label}</p>
            <p className="text-2xl font-semibold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <section className="surface p-6 overflow-x-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-lg">Recent orders</h2>
          </div>
          {recentOrders.length === 0 ? <p className="text-muted text-sm">No orders yet.</p> : (
            <table className="w-full text-sm">
              <thead><tr className="text-left text-muted border-b border-line">
                <th className="py-2 pr-3 font-medium">Order</th><th className="py-2 pr-3 font-medium">Customer</th><th className="py-2 pr-3 font-medium">Total</th><th className="py-2 font-medium">Status</th>
              </tr></thead>
              <tbody>
                {recentOrders.map((o) => (
                  <tr key={o.id} className="border-b border-line last:border-0">
                    <td className="py-3 pr-3 font-medium">{o.orderNumber}<div className="text-xs text-muted font-normal">{new Date(o.createdAt).toLocaleDateString()}</div></td>
                    <td className="py-3 pr-3 text-muted">{o.customerName}<div className="text-xs">{o.email}</div></td>
                    <td className="py-3 pr-3">{formatPrice(o.total)}</td>
                    <td className="py-3"><OrderStatusSelect orderNumber={o.orderNumber} current={o.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <section className="surface p-6 overflow-x-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-lg">Product inventory</h2>
            <Link href="/admin/products" className="text-sm text-accent-2 hover:text-accent">View all</Link>
          </div>
          <table className="w-full text-sm">
            <thead><tr className="text-left text-muted border-b border-line">
              <th className="py-2 pr-3 font-medium">Product</th><th className="py-2 pr-3 font-medium">Price</th><th className="py-2 pr-3 font-medium">Stock</th>
            </tr></thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-line last:border-0">
                  <td className="py-3 pr-3"><div className="font-medium">{p.name}</div><div className="text-xs text-muted">{p.category.name}</div></td>
                  <td className="py-3 pr-3">{formatPrice(p.salePrice ?? p.price)}</td>
                  <td className="py-3 pr-3">{p.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <div className="mt-8 surface p-6">
        <h2 className="font-semibold text-lg mb-2">Admin capabilities</h2>
        <p className="text-muted text-sm leading-relaxed max-w-3xl">This dashboard provides secure admin access, order visibility, status updates, and product inventory visibility backed by the database. The schema also supports categories, coupons, reviews, blog posts, contact messages, and supplier fields for future management screens and integrations. Supplier cost fields remain admin-only.</p>
      </div>
    </div>
  );
}