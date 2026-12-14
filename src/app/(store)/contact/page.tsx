"use client";
import { useState } from "react";
import { site } from "@/lib/site";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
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
              <p className="text-muted">Thanks for reaching out. This demo form confirms receipt on-screen. For production, connect it to your support inbox or helpdesk.</p>
            </div>
          ) : (
            <form onSubmit={(e)=>{e.preventDefault(); setSent(true);}} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label" htmlFor="name">Name</label><input id="name" required className="input" /></div>
                <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" required className="input" /></div>
              </div>
              <div><label className="label" htmlFor="subject">Subject</label><input id="subject" required className="input" /></div>
              <div><label className="label" htmlFor="message">Message</label><textarea id="message" required className="input min-h-[140px]" /></div>
              <button className="btn btn-primary" type="submit">Send message</button>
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
