"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { formatPrice } from "@/lib/site";

type User = { id: string; name: string; email: string; role: string } | null;
type Order = { orderNumber: string; status: string; paymentStatus: string; total: number; currency: string; createdAt: string; items: {name:string;quantity:number;price:number}[] };

export default function AccountPage() {
  const [user, setUser] = useState<User>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [mode, setMode] = useState<"login"|"register">("login");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const router = useRouter();

  useEffect(() => {
    (async () => {
      try {
        const me = await fetch("/api/auth/me").then(r=>r.json());
        setUser(me.user);
        if (me.user) {
          const o = await fetch("/api/account/orders").then(r=>r.json());
          setOrders(o.orders || []);
        }
      } finally { setLoading(false); }
    })();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setError("");
    const url = mode === "login" ? "/api/auth/login" : "/api/auth/register";
    const res = await fetch(url, { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(form) });
    const data = await res.json();
    if (!res.ok) { setError(data.error || "Something went wrong."); return; }
    const me = await fetch("/api/auth/me").then(r=>r.json());
    setUser(me.user);
    const o = await fetch("/api/account/orders").then(r=>r.json());
    setOrders(o.orders || []);
    if (me.user?.role === "ADMIN") router.push("/admin");
  };

  const logout = async () => { await fetch("/api/auth/logout", {method:"POST"}); setUser(null); setOrders([]); };

  if (loading) return <div className="container-shell py-16 text-muted">Loading...</div>;

  if (user) {
    return (
      <div className="container-shell py-10 md:py-14">
        <p className="eyebrow mb-3">Account</p>
        <h1 className="section-title mb-6">Welcome, {user.name.split(" ")[0]}</h1>
        <div className="grid lg:grid-cols-[340px_1fr] gap-6">
          <div className="surface p-6 h-fit">
            <h2 className="font-semibold mb-3">Account details</h2>
            <p className="text-sm text-muted">Name</p><p className="mb-3">{user.name}</p>
            <p className="text-sm text-muted">Email</p><p className="mb-4">{user.email}</p>
            <div className="flex gap-3 flex-wrap">
              {user.role === "ADMIN" && <Link href="/admin" className="btn btn-primary">Open admin dashboard</Link>}
              <button onClick={logout} className="btn btn-secondary">Sign out</button>
            </div>
          </div>
          <div className="surface p-6 overflow-x-auto">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="font-semibold">Order history</h2>
              <Link href="/order-tracking" className="text-sm text-accent-2 hover:text-accent">Track by order #</Link>
            </div>
            {orders.length === 0 ? (
              <p className="text-muted text-sm">No orders found for this account email yet.</p>
            ) : (
              <table className="w-full text-sm">
                <thead><tr className="text-left text-muted border-b border-line">
                  <th className="py-2 pr-3 font-medium">Order</th><th className="py-2 pr-3 font-medium">Date</th><th className="py-2 pr-3 font-medium">Total</th><th className="py-2 pr-3 font-medium">Status</th>
                </tr></thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.orderNumber} className="border-b border-line last:border-0">
                      <td className="py-3 pr-3 font-medium">{o.orderNumber}<div className="text-xs text-muted font-normal">{o.items.length} item(s)</div></td>
                      <td className="py-3 pr-3 text-muted">{new Date(o.createdAt).toLocaleDateString()}</td>
                      <td className="py-3 pr-3">{formatPrice(o.total, o.currency)}</td>
                      <td className="py-3 pr-3"><span className="badge badge-muted">{o.status}</span><div className="text-xs text-muted mt-1">{o.paymentStatus}</div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-shell py-10 md:py-14">
      <div className="max-w-md mx-auto">
        <p className="eyebrow mb-3">Account</p>
        <h1 className="section-title mb-2">{mode === "login" ? "Sign in" : "Create account"}</h1>
        <p className="text-muted mb-8">{mode === "login" ? "Access your account and orders." : "Create an account for a faster checkout."}</p>
        <form onSubmit={submit} className="surface p-6 space-y-4">
          {mode === "register" && (
            <div><label className="label" htmlFor="name">Full name</label><input id="name" className="input" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></div>
          )}
          <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" className="input" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
          <div><label className="label" htmlFor="password">Password</label><input id="password" type="password" className="input" required minLength={8} value={form.password} onChange={e=>setForm({...form,password:e.target.value})} /><p className="text-xs text-muted mt-1">Minimum 8 characters.</p></div>
          {error && <p className="text-sm text-red-300 bg-red-500/10 border border-red-500/20 rounded-lg p-3">{error}</p>}
          <button type="submit" className="btn btn-primary w-full">{mode === "login" ? "Sign in" : "Create account"}</button>
        </form>
        <p className="text-sm text-muted mt-5 text-center">
          {mode === "login" ? "No account? " : "Already have an account? "}
          <button onClick={()=>{setMode(mode==="login"?"register":"login"); setError("");}} className="text-accent-2 hover:text-accent underline">
            {mode === "login" ? "Create one" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
}