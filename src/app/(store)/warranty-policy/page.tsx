import type { Metadata } from "next";
export const metadata: Metadata = { title: "Warranty Policy" };
export default function Page() {
  return (
    <div className="container-shell py-10 md:py-14">
      <div className="max-w-3xl">
        <p className="eyebrow mb-3">Policy</p>
        <h1 className="section-title mb-5">Warranty Policy</h1>
        <p className="text-muted leading-relaxed mb-8">Warranty and defect support.</p>
      </div>
      <div className="max-w-3xl surface p-6 md:p-8 space-y-6 text-sm leading-7 text-zinc-300">
        
<p><strong className="text-foreground">Manufacturer warranty.</strong> Some products may include manufacturer warranty; terms vary by brand and region. Where applicable, warranty details are shown on the product page.</p>
<p><strong className="text-foreground">Store support.</strong> For items sold by VR Store, we provide support for manufacturing defects as stated on the product page (e.g., 7-day replacement for manufacturing defects on selected accessories).</p>
<p><strong className="text-foreground">Exclusions.</strong> Physical damage, misuse, liquid damage, unauthorized repairs, or normal wear are not covered.</p>
<p><strong className="text-foreground">How to claim.</strong> Contact support with your order number, description, and clear photos/video of the issue.</p>

      </div>
    </div>
  );
}
