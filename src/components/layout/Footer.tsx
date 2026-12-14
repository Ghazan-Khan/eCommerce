import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { categoryNav } from "@/lib/navigation";

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#0b0b0e]">
      <div className="container-shell py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 border border-accent/30 text-accent font-bold text-sm">VR</span>
            <span className="font-semibold tracking-[0.12em] text-[15px]">VR STORE</span>
          </div>
          <p className="text-muted leading-relaxed max-w-sm mb-5">
            Premium VR accessories and gaming essentials for Meta Quest and compatible systems. Built for players who care about comfort, immersion, and quality.
          </p>
          <p className="text-xs text-zinc-500 leading-relaxed max-w-sm mb-5">
            Independent retailer. Not affiliated with, endorsed by, or authorized by Meta Platforms, Inc. Meta, Quest, and related marks are trademarks of their respective owners.
          </p>
          <div className="flex gap-3">
            {[{href:site.socials.facebook,label:"Facebook"},{href:site.socials.instagram,label:"Instagram"},{href:site.socials.youtube,label:"YouTube"}].map(({href,label})=>(
              <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="h-9 w-9 rounded-lg border border-line flex items-center justify-center text-muted hover:text-foreground hover:border-accent/40 transition-colors text-xs font-semibold">
                {label.slice(0,2)}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-4 text-foreground">Shop</h3>
          <ul className="space-y-2.5 text-sm text-muted">
            {categoryNav.slice(0,6).map((c)=>(<li key={c.href}><Link href={c.href} className="hover:text-foreground transition-colors">{c.label}</Link></li>))}
            <li><Link href="/deals" className="hover:text-foreground transition-colors">Deals & Offers</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-4 text-foreground">Company</h3>
          <ul className="space-y-2.5 text-sm text-muted">
            <li><Link href="/about" className="hover:text-foreground transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
            <li><Link href="/blog" className="hover:text-foreground transition-colors">VR Guides & Blog</Link></li>
            <li><Link href="/blog/meta-quest-guides" className="hover:text-foreground transition-colors">Meta Quest Guides</Link></li>
            <li><Link href="/blog/vr-troubleshooting" className="hover:text-foreground transition-colors">Troubleshooting</Link></li>
            <li><Link href="/faq" className="hover:text-foreground transition-colors">FAQ</Link></li>
            <li><Link href="/order-tracking" className="hover:text-foreground transition-colors">Order Tracking</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-4 text-foreground">Support</h3>
          <ul className="space-y-2.5 text-sm text-muted mb-5">
            <li><Link href="/shipping-policy" className="hover:text-foreground transition-colors">Shipping Policy</Link></li>
            <li><Link href="/returns-policy" className="hover:text-foreground transition-colors">Returns & Refunds</Link></li>
            <li><Link href="/warranty-policy" className="hover:text-foreground transition-colors">Warranty Policy</Link></li>
            <li><Link href="/affiliate-disclosure" className="hover:text-foreground transition-colors">Affiliate Disclosure</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-foreground transition-colors">Terms & Conditions</Link></li>
          </ul>
          <ul className="space-y-2.5 text-sm text-muted">
            <li className="flex gap-2"><Mail size={15} className="mt-0.5 text-accent-2 shrink-0" /><a href={`mailto:${site.email}`} className="hover:text-foreground">{site.email}</a></li>
            <li className="flex gap-2"><Phone size={15} className="mt-0.5 text-accent-2 shrink-0" /><span>{site.phone}</span></li>
            <li className="flex gap-2"><MapPin size={15} className="mt-0.5 text-accent-2 shrink-0" /><span>{site.address}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-shell py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Prices in PKR. Product compatibility should be confirmed before purchase.</p>
        </div>
      </div>
    </footer>
  );
}
