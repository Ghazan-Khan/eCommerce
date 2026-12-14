"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/store/CartProvider";
import { formatPrice } from "@/lib/site";
import { CheckCircle2, AlertCircle } from "lucide-react";

type Form = {
  customerName: string; email: string; phone: string;
  shippingLine1: string; shippingLine2: string; shippingCity: string; shippingState: string; shippingPostal: string; shippingCountry: string;
  billingSameAsShipping: boolean;
  billingLine1: string; billingCity: string; billingState: string; billingPostal: string; billingCountry: string;
  paymentMethod: "cod" | "bank_transfer" | "card";
  couponCode: string; notes: string;
};

const initial: Form = {
  customerName: "", email: "", phone: "",
  shippingLine1: "", shippingLine2: "", shippingCity: "", shippingState: "", shippingPostal: "", shippingCountry: "Pakistan",
  billingSameAsShipping: true,
  billingLine1: "", billingCity: "", billingState: "", billingPostal: "", billingCountry: "Pakistan",
  paymentMethod: "cod", couponCode: "", notes: "",
};

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [form, setForm] = useState<Form>(initial);
  const [status, setStatus] = useState<"idle"|"submitting"|"success"|"error">("idle");
  const [error, setError] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [orderTotal, setOrderTotal] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("");

  const shipping = subtotal >= 15000 || subtotal === 0 ? 0 : 500;
  const total = subtotal + shipping;
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (items.length === 0) { setError("Your cart is empty."); return; }
    setStatus("submitting");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({ slug: i.slug, quantity: i.quantity })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Order failed.");
      setOrderNumber(data.orderNumber);
      setOrderTotal(data.total);
      setPaymentMethod(data.paymentMethod);
      clear();
      setStatus("success");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="container-shell py-14 md:py-20">
        <div className="max-w-2xl mx-auto surface p-8 md:p-10 text-center">
          <CheckCircle2 size={52} className="text-green-400 mx-auto mb-4" />
          <p className="eyebrow justify-center mb-3">Order confirmed</p>
          <h1 className="section-title mb-4">Thank you for your order.</h1>
          <p className="text-muted mb-6">We&apos;ve received your order. A confirmation message will be sent to your contact details.</p>
          <div className="bg-[#101014] border border-line rounded-xl p-5 text-left mb-6 space-y-2">
            <div className="flex justify-between gap-4"><span className="text-muted">Order number</span><span className="font-semibold">{orderNumber}</span></div>
            <div className="flex justify-between gap-4"><span className="text-muted">Total</span><span className="font-semibold">{formatPrice(orderTotal)}</span></div>
            <div className="flex justify-between gap-4"><span className="text-muted">Payment</span><span className="font-medium capitalize">{paymentMethod.replace("_"," ")}</span></div>
          </div>
          {paymentMethod === "bank_transfer" && (
            <div className="text-left bg-accent/5 border border-accent/20 rounded-xl p-5 mb-6 text-sm text-zinc-300">
              <p className="font-medium text-foreground mb-2">Bank transfer instructions</p>
              <p className="text-muted">Please transfer the total to the account details provided in your confirmation email / configured by the store. Use your order number as the payment reference. Your order will be processed once payment is confirmed.</p>
            </div>
          )}
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/order-tracking" className="btn btn-primary">Track your order</Link>
            <Link href="/shop" className="btn btn-secondary">Continue shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-shell py-10 md:py-14">
      <p className="eyebrow mb-3">Checkout</p>
      <h1 className="section-title mb-8">Secure checkout</h1>
      {items.length === 0 ? (
        <div className="surface p-10 max-w-xl">
          <p className="text-lg font-medium mb-2">Your cart is empty</p>
          <p className="text-muted mb-5">Add products to your cart before checking out.</p>
          <Link href="/shop" className="btn btn-primary">Shop products</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="grid lg:grid-cols-[1fr_420px] gap-8 items-start">
          <div className="space-y-6">
            <section className="surface p-6">
              <h2 className="text-lg font-semibold mb-5">Contact information</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2"><label className="label" htmlFor="name">Full name</label><input id="name" required className="input" value={form.customerName} onChange={e=>set("customerName",e.target.value)} /></div>
                <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" required className="input" value={form.email} onChange={e=>set("email",e.target.value)} /></div>
                <div><label className="label" htmlFor="phone">Phone</label><input id="phone" required className="input" value={form.phone} onChange={e=>set("phone",e.target.value)} placeholder="+92..." /></div>
              </div>
            </section>

            <section className="surface p-6">
              <h2 className="text-lg font-semibold mb-5">Shipping address</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2"><label className="label" htmlFor="line1">Address line 1</label><input id="line1" required className="input" value={form.shippingLine1} onChange={e=>set("shippingLine1",e.target.value)} /></div>
                <div className="sm:col-span-2"><label className="label" htmlFor="line2">Address line 2 (optional)</label><input id="line2" className="input" value={form.shippingLine2} onChange={e=>set("shippingLine2",e.target.value)} /></div>
                <div><label className="label" htmlFor="city">City</label><input id="city" required className="input" value={form.shippingCity} onChange={e=>set("shippingCity",e.target.value)} /></div>
                <div><label className="label" htmlFor="state">State / Province</label><input id="state" required className="input" value={form.shippingState} onChange={e=>set("shippingState",e.target.value)} /></div>
                <div><label className="label" htmlFor="postal">Postal code</label><input id="postal" required className="input" value={form.shippingPostal} onChange={e=>set("shippingPostal",e.target.value)} /></div>
                <div><label className="label" htmlFor="country">Country</label><input id="country" required className="input" value={form.shippingCountry} onChange={e=>set("shippingCountry",e.target.value)} /></div>
              </div>
            </section>

            <section className="surface p-6">
              <h2 className="text-lg font-semibold mb-5">Payment method</h2>
              <div className="space-y-3">
                {[
                  { v: "cod", label: "Cash on Delivery (COD)", desc: "Pay when your order arrives. Available for supported locations in Pakistan." },
                  { v: "bank_transfer", label: "Bank Transfer", desc: "Transfer to our bank account. Order is processed after payment confirmation." },
                  { v: "card", label: "Card Payment (when configured)", desc: "Secure online card payment via configured provider. If not configured, choose another method." },
                ].map((m) => (
                  <label key={m.v} className={`flex gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${form.paymentMethod===m.v ? "border-accent/50 bg-accent/5" : "border-line hover:border-zinc-600"}`}>
                    <input type="radio" name="paymentMethod" value={m.v} checked={form.paymentMethod===m.v} onChange={()=>set("paymentMethod", m.v as Form["paymentMethod"])} className="mt-1 accent-violet-500" />
                    <div><p className="font-medium text-sm">{m.label}</p><p className="text-xs text-muted mt-1">{m.desc}</p></div>
                  </label>
                ))}
              </div>
            </section>

            <section className="surface p-6">
              <h2 className="text-lg font-semibold mb-5">Notes (optional)</h2>
              <textarea className="input min-h-[100px]" value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="Delivery instructions or order notes..." />
            </section>
          </div>

          <div className="space-y-6 lg:sticky lg:top-24">
            <section className="surface p-6">
              <h2 className="text-lg font-semibold mb-5">Order summary</h2>
              <ul className="space-y-4 mb-5">
                {items.map((i) => (
                  <li key={i.id} className="flex gap-3">
                    <div className="w-14 h-14 rounded-md bg-[#16161b] border border-line overflow-hidden shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={i.image} alt={i.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-2">{i.name}</p>
                      <p className="text-xs text-muted mt-0.5">Qty {i.quantity}</p>
                    </div>
                    <p className="text-sm font-medium">{formatPrice(i.price * i.quantity)}</p>
                  </li>
                ))}
              </ul>
              <div className="space-y-3 text-sm border-t border-line pt-4">
                <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-muted">Shipping</span><span>{shipping === 0 ? <span className="text-green-400">Free</span> : formatPrice(shipping)}</span></div>
                <div className="flex justify-between"><span className="text-muted">Tax</span><span className="text-muted">Calculated per order (if applicable)</span></div>
                <div className="flex justify-between font-semibold text-base border-t border-line pt-3"><span>Total</span><span>{formatPrice(total)}</span></div>
              </div>
              <div className="mt-5">
                <label className="label" htmlFor="coupon">Coupon code</label>
                <input id="coupon" className="input" value={form.couponCode} onChange={e=>set("couponCode",e.target.value.toUpperCase())} placeholder="e.g. WELCOME10" />
                <p className="text-xs text-muted mt-2">Coupon is validated when you place the order.</p>
              </div>
              {error && <div className="mt-4 flex gap-2 text-sm text-red-300 bg-red-500/10 border border-red-500/20 rounded-lg p-3"><AlertCircle size={16} className="shrink-0 mt-0.5" />{error}</div>}
              <button type="submit" disabled={status==="submitting"} className="btn btn-primary w-full mt-6 disabled:opacity-60">
                {status==="submitting" ? "Placing order..." : "Place order"}
              </button>
              <p className="text-xs text-muted mt-4 leading-relaxed">By placing your order you agree to our <Link href="/terms" className="underline hover:text-foreground">Terms</Link> and <Link href="/privacy-policy" className="underline hover:text-foreground">Privacy Policy</Link>. Card payments are processed only through configured providers; we never simulate payment success.</p>
            </section>
          </div>
        </form>
      )}
    </div>
  );
}
