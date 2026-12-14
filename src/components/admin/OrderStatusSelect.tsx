"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const statuses = ["PENDING","PROCESSING","SHIPPED","DELIVERED","CANCELLED","REFUNDED"] as const;

export function OrderStatusSelect({ orderNumber, current }: { orderNumber: string; current: string }) {
  const [status, setStatus] = useState(current);
  const [saving, setSaving] = useState(false);
  const router = useRouter();
  const save = async (next: string) => {
    setStatus(next); setSaving(true);
    await fetch("/api/admin/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ orderNumber, status: next }) });
    setSaving(false); router.refresh();
  };
  return (
    <label className="inline-flex items-center gap-2">
      <span className="sr-only">Status for {orderNumber}</span>
      <select className="input !py-1.5 !px-2 !w-auto text-xs" value={status} disabled={saving} onChange={(e)=>save(e.target.value)}>
        {statuses.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
    </label>
  );
}