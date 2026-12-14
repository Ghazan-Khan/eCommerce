import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms & Conditions" };
export default function Page() {
  return (
    <div className="container-shell py-10 md:py-14">
      <div className="max-w-3xl">
        <p className="eyebrow mb-3">Policy</p>
        <h1 className="section-title mb-5">Terms & Conditions</h1>
        <p className="text-muted leading-relaxed mb-8">The rules for using our website and placing orders.</p>
      </div>
      <div className="max-w-3xl surface p-6 md:p-8 space-y-6 text-sm leading-7 text-zinc-300">
        
<p><strong className="text-foreground">General.</strong> By using this website, you agree to these terms. VR Store is an independent retailer.</p>
<p><strong className="text-foreground">Products & compatibility.</strong> We aim to provide accurate product information, but you are responsible for confirming compatibility with your specific device/model before purchase.</p>
<p><strong className="text-foreground">Pricing.</strong> Prices are listed in PKR unless stated otherwise. We may update prices and availability without notice. Errors may be corrected and orders may be cancelled/refunded if necessary.</p>
<p><strong className="text-foreground">Orders.</strong> An order is confirmed when accepted by us. We may refuse or cancel orders for fraud prevention, stock issues, or incorrect pricing.</p>
<p><strong className="text-foreground">Limitation.</strong> To the extent permitted by law, we are not liable for indirect or consequential losses arising from use of products or the website.</p>

      </div>
    </div>
  );
}
