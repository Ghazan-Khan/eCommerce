import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/site";
import { OrderStatusSelect } from "@/components/admin/OrderStatusSelect";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const user = await getSession();
  if (!user || user.role !== "ADMIN") redirect("/account");
  const orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 100, include: { items: true } });

  return (
    <div className="container-shell py-10 md:py-14">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <p className="eyebrow mb-3">Admin</p>
          <h1 className="section-title">Orders</h1>
          <p className="text-muted mt-2">Review orders and update fulfillment status.</p>
        </div>
        <Link href="/admin" className="btn btn-secondary">Back to dashboard</Link>
      </div>
      <div className="surface p-6 overflow-x-auto">
        {orders.length === 0 ? <p className="text-muted text-sm">No orders yet.</p> : (
          <table className="w-full text-sm">
            <thead><tr className="text-left text-muted border-b border-line">
              <th className="py-2 pr-3 font-medium">Order</th><th className="py-2 pr-3 font-medium">Customer</th><th className="py-2 pr-3 font-medium">Items</th><th className="py-2 pr-3 font-medium">Total</th><th className="py-2 pr-3 font-medium">Payment</th><th className="py-2 font-medium">Status</th>
            </tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-line last:border-0 align-top">
                  <td className="py-3 pr-3 font-medium">{o.orderNumber}<div className="text-xs text-muted font-normal">{new Date(o.createdAt).toLocaleString()}</div></td>
                  <td className="py-3 pr-3 text-muted">{o.customerName}<div className="text-xs">{o.email}</div><div className="text-xs">{o.shippingCity}, {o.shippingCountry}</div></td>
                  <td className="py-3 pr-3 text-muted">{o.items.map(i=>`${i.name} x${i.quantity}`).join(", ")}</td>
                  <td className="py-3 pr-3">{formatPrice(o.total, o.currency)}</td>
                  <td className="py-3 pr-3"><span className="badge badge-muted">{o.paymentStatus}</span><div className="text-xs text-muted mt-1">{o.paymentMethod}</div></td>
                  <td className="py-3"><OrderStatusSelect orderNumber={o.orderNumber} current={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}