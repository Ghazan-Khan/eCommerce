import type { Metadata } from "next";
export const metadata: Metadata = { title: "Frequently Asked Questions" };
export default function Page() {
  return (
    <div className="container-shell py-10 md:py-14">
      <div className="max-w-3xl">
        <p className="eyebrow mb-3">Help</p>
        <h1 className="section-title mb-5">Frequently Asked Questions</h1>
        <p className="text-muted leading-relaxed mb-8">Quick answers to common questions about orders, compatibility, shipping, and returns.</p>
      </div>
      <div className="max-w-3xl surface p-6 md:p-8 space-y-6 text-sm leading-7 text-zinc-300">
        
<div><h2 className="text-foreground font-semibold text-base mb-2">Are you affiliated with Meta?</h2><p>No. VR Store is an independent retailer and is not affiliated with, endorsed by, or authorized by Meta Platforms, Inc.</p></div>
<div><h2 className="text-foreground font-semibold text-base mb-2">How do I know if an accessory fits my headset?</h2><p>Check the &quot;Compatibility&quot; section on each product page. If you&apos;re unsure, contact us before ordering with your exact headset model.</p></div>
<div><h2 className="text-foreground font-semibold text-base mb-2">Where do you deliver?</h2><p>We currently deliver across Pakistan. Shipping options and costs are shown at checkout. International expansion is planned.</p></div>
<div><h2 className="text-foreground font-semibold text-base mb-2">What payment methods do you accept?</h2><p>We support Cash on Delivery and Bank Transfer. Card payments may be available when a payment provider is configured.</p></div>
<div><h2 className="text-foreground font-semibold text-base mb-2">How long does delivery take?</h2><p>Typical delivery is 2?5 business days within major cities in Pakistan, and may take longer for remote areas. See our Shipping Policy for details.</p></div>
<div><h2 className="text-foreground font-semibold text-base mb-2">Can I return a product?</h2><p>Yes, subject to our Returns & Refunds Policy. Items must be unused and in original packaging unless defective.</p></div>

      </div>
    </div>
  );
}
