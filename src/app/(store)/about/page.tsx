import type { Metadata } from "next";
export const metadata: Metadata = { title: "About Us" };
export default function Page() {
  return (
    <div className="container-shell py-10 md:py-14">
      <div className="max-w-3xl">
        <p className="eyebrow mb-3">Our story</p>
        <h1 className="section-title mb-5">About Us</h1>
        <p className="text-muted leading-relaxed mb-8">VR Store is an independent VR technology retailer focused on premium accessories, honest product information, and a better virtual reality experience.</p>
      </div>
      <div className="max-w-3xl surface p-6 md:p-8 space-y-6 text-sm leading-7 text-zinc-300">
        
<p><strong className="text-foreground">Built for VR players.</strong> We started VR Store with a simple goal: make it easier to find VR accessories that actually fit, feel good, and last. Whether you play on Meta Quest 3 or Quest 3S, the right strap, case, dock, or grip can completely change your experience.</p>
<p><strong className="text-foreground">Independent & transparent.</strong> VR Store is an independent retailer. We are not affiliated with, endorsed by, or authorized by Meta Platforms, Inc. Brand names are used only to indicate compatibility where applicable.</p>
<p><strong className="text-foreground">What we care about.</strong> Clear compatibility, fair policies, secure checkout, and responsive support. We avoid fake hype and focus on products that solve real comfort, protection, and gameplay needs.</p>
<p><strong className="text-foreground">Where we serve.</strong> We currently serve customers in Pakistan and are building the foundation to expand internationally.</p>

      </div>
    </div>
  );
}
