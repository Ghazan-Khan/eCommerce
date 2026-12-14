import type { Metadata } from "next";
export const metadata: Metadata = { title: "Returns & Refunds Policy" };
export default function Page() {
  return (
    <div className="container-shell py-10 md:py-14">
      <div className="max-w-3xl">
        <p className="eyebrow mb-3">Policy</p>
        <h1 className="section-title mb-5">Returns & Refunds Policy</h1>
        <p className="text-muted leading-relaxed mb-8">A fair, transparent returns process.</p>
      </div>
      <div className="max-w-3xl surface p-6 md:p-8 space-y-6 text-sm leading-7 text-zinc-300">
        
<p><strong className="text-foreground">Return window.</strong> If eligible, returns may be requested within 7 days of delivery. Please contact support with your order number and reason.</p>
<p><strong className="text-foreground">Condition.</strong> Returned items should be unused, in original packaging, with all accessories included. Hygiene-sensitive items (e.g., facial interfaces) may only be returnable if unopened or defective.</p>
<p><strong className="text-foreground">Defective or wrong item.</strong> If you receive a defective or incorrect item, contact us promptly with photos/video evidence so we can resolve it.</p>
<p><strong className="text-foreground">Refunds.</strong> Approved refunds are issued to the original payment method or as store credit where applicable. Processing times depend on the payment provider/bank.</p>
<p><strong className="text-foreground">Non-returnable cases.</strong> Damage caused by misuse, unauthorized modification, or normal wear may not be eligible.</p>

      </div>
    </div>
  );
}
