import type { Metadata } from "next";
export const metadata: Metadata = { title: "Affiliate Disclosure" };
export default function Page() {
  return (
    <div className="container-shell py-10 md:py-14">
      <div className="max-w-3xl">
        <p className="eyebrow mb-3">Disclosure</p>
        <h1 className="section-title mb-5">Affiliate Disclosure</h1>
        <p className="text-muted leading-relaxed mb-8">Transparency matters. This page explains how affiliate links are handled if they are ever used.</p>
      </div>
      <div className="max-w-3xl surface p-6 md:p-8 space-y-5 text-sm leading-7 text-zinc-300">
        <p><strong className="text-foreground">Current status.</strong> VR Store does not currently publish affiliate product links. If we add affiliate partnerships in the future, we will clearly label affiliate links and update this page.</p>
        <p><strong className="text-foreground">No paid endorsements claimed.</strong> We do not claim manufacturer endorsement or affiliation. Any future affiliate relationship will not change our commitment to honest compatibility information and clear policies.</p>
        <p><strong className="text-foreground">Questions.</strong> Contact us if you have questions about how we select or recommend products.</p>
      </div>
    </div>
  );
}