import type { Metadata } from "next";
export const metadata: Metadata = { title: "Shipping Policy" };
export default function Page() {
  return (
    <div className="container-shell py-10 md:py-14">
      <div className="max-w-3xl">
        <p className="eyebrow mb-3">Policy</p>
        <h1 className="section-title mb-5">Shipping Policy</h1>
        <p className="text-muted leading-relaxed mb-8">Clear delivery information for customers in Pakistan.</p>
      </div>
      <div className="max-w-3xl surface p-6 md:p-8 space-y-6 text-sm leading-7 text-zinc-300">
        
<p><strong className="text-foreground">Delivery area.</strong> We currently ship within Pakistan. International shipping may be added in the future.</p>
<p><strong className="text-foreground">Processing time.</strong> Orders are typically processed within 1?2 business days after confirmation (and after payment confirmation for bank transfers).</p>
<p><strong className="text-foreground">Delivery time.</strong> Estimated delivery is 2?5 business days for major cities and 3?7 business days for other areas. Delays may occur due to courier operations, holidays, or unforeseen circumstances.</p>
<p><strong className="text-foreground">Shipping fees.</strong> Shipping is calculated at checkout. We may offer free delivery promotions (e.g., orders over a stated threshold) as shown on the website.</p>
<p><strong className="text-foreground">Tracking.</strong> When available, tracking details will be shared after dispatch. You can also use the Order Tracking page.</p>

      </div>
    </div>
  );
}
