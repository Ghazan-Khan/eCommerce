"use client";
import { useState } from "react";
import { site } from "@/lib/site";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send message.");
      setSent(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not send message.");
    } finally { setLoading(false); }
  };

  return (
    <div className="container-shell py-10 md:py-14">
      <div className="max-w-3xl mb-10">
        <p className="eyebrow mb-3">Contact</p>
        <h1 className="section-title mb-4">We&apos;re here to help.</h1>
        <p className="text-muted">Questions about compatibility, orders, or setup? Send us a message and we&apos;ll get back to you.</p>
      </div>
      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="surface p-6 md:p-8">
          {sent ? (
            <div className="py-8">
              <p className="text-lg font-semibold mb-2">Message received</p>
              <p className="text-muted">Thanks for reaching out. Your message has been saved and our team can follow up using the email you provided. For production, also connect notifications to your support inbox/helpdesk.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label" htmlFor="name">Name</label><input id="name" required className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></div>
                <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" required className="input" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
              </div>
              <div><label className="label" htmlFor="subject">Subject</label><input id="subject" required className="input" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} /></div>
              <div><label className="label" htmlFor="message">Message</label><textarea id="message" required className="input min-h-[140px]" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} /></div>
              {error && <p className="text-sm text-red-300 bg-red-500/10 border border-red-500/20 rounded-lg p-3">{error}</p>}
              <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? "Sending..." : "Send message"}</button>
            </form>
          )}
        </div>
        <div className="surface p-6 md:p-8 h-fit space-y-5 text-sm">
          <h2 className="font-semibold text-lg">Contact details</h2>
          <p className="flex gap-3 text-muted"><Mail size={16} className="text-accent-2 mt-0.5" /> <a href={`mailto:${site.email}`} className="hover:text-foreground">{site.email}</a></p>
          <p className="flex gap-3 text-muted"><Phone size={16} className="text-accent-2 mt-0.5" /> {site.phone}</p>
          <p className="flex gap-3 text-muted"><MapPin size={16} className="text-accent-2 mt-0.5" /> {site.address}</p>
          <p className="text-xs text-zinc-500 pt-4 border-t border-line">Business hours and response times can be configured by the store admin.</p>
        </div>
      </div>
    </div>
  );
}
