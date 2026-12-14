"use client";
import { useState } from "react";
import { formatPrice } from "@/lib/site";

export default function OrderTrackingPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState<{orderNumber:string;status:string;paymentStatus:string;total:number;currency:string;createdAt:string;shippingCity:string;shippingCountry:string;trackingNumber?:string|null;items:{name:string;quantity:number;price:number}[]} | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setOrder(null); setLoading(true);
    try {
      const res = await fetch("/api/orders/track", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ orderNumber, email }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Not found");
      setOrder(data.order);
    } catch (err: unknown) { setError(err instanceof Error ? err.message : "Not found"); }
    finally { setLoading(false); }
  };

  return (
    <div className="container-shell py-10 md:py-14">
      <div className="max-w-2xl">
        <p className="eyebrow mb-3">Support</p>
        <h1 className="section-title mb-4">Track your order</h1>
        <p className="text-muted mb-8">Enter your order number and the email used at checkout.</p>
        <form onSubmit={submit} className="surface p-6 space-y-4 mb-8">
          <div><label className="label" htmlFor="on">Order number</label><input id="on" className="input" required value={orderNumber} onChange={e=>setOrderNumber(e.target.value)} placeholder="VR-YYYYMMDD-XXXXXX" /></div>
          <div><label className="label" htmlFor="em">Email</label><input id="em" type="email" className="input" required value={email} onChange={e=>setEmail(e.target.value)} /></div>
          {error && <p className="text-sm text-red-300 bg-red-500/10 border border-red-500/20 rounded-lg p-3">{error}</p>}
          <button className="btn btn-primary" disabled={loading}>{loading ? "Looking up..." : "Track order"}</button>
        </form>

        {order && (
          <div className="surface p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-sm text-muted">Order</p>
                <p className="text-xl font-semibold">{order.orderNumber}</p>
              </div>
              <div className="text-right">
                <span className="badge">{order.status}</span>
                <p className="text-sm text-muted mt-2">Payment: {order.paymentStatus}</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 text-sm mb-5">
              <div><p className="text-muted">Placed</p><p>{new Date(order.createdAt).toLocaleString()}</p></div>
              <div><p className="text-muted">Total</p><p>{formatPrice(order.total, order.currency)}</p></div>
              <div><p className="text-muted">Ship to</p><p>{order.shippingCity}, {order.shippingCountry}</p></div>
              <div><p className="text-muted">Tracking number</p><p>{order.trackingNumber || "Not assigned yet"}</p></div>
            </div>
            <div className="border-t border-line pt-4">
              <p className="font-medium mb-3">Items</p>
              <ul className="space-y-2 text-sm">
                {order.items.map((it, i)=>(<li key={i} className="flex justify-between gap-4"><span className="text-muted">{it.name} ? {it.quantity}</span><span>{formatPrice(it.price * it.quantity)}</span></li>))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
