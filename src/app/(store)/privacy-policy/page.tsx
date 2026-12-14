import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy" };
export default function Page() {
  return (
    <div className="container-shell py-10 md:py-14">
      <div className="max-w-3xl">
        <p className="eyebrow mb-3">Policy</p>
        <h1 className="section-title mb-5">Privacy Policy</h1>
        <p className="text-muted leading-relaxed mb-8">How we handle your information.</p>
      </div>
      <div className="max-w-3xl surface p-6 md:p-8 space-y-6 text-sm leading-7 text-zinc-300">
        
<p><strong className="text-foreground">Information we collect.</strong> We collect information you provide when placing an order or contacting us (name, email, phone, address, order details). We may also collect basic analytics data to improve the site.</p>
<p><strong className="text-foreground">How we use it.</strong> To process orders, provide support, communicate about purchases, prevent fraud, and improve our services.</p>
<p><strong className="text-foreground">Payments.</strong> Payment details are handled by configured payment providers when used. We do not store full card numbers on our servers.</p>
<p><strong className="text-foreground">Sharing.</strong> We share necessary information with delivery and payment partners to fulfill orders. We do not sell personal data.</p>
<p><strong className="text-foreground">Security.</strong> We use reasonable technical measures to protect data, but no system is 100% secure.</p>
<p><strong className="text-foreground">Contact.</strong> For privacy requests, contact support using the details on our Contact page.</p>

      </div>
    </div>
  );
}
