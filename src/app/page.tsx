import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck, BadgeCheck, Headset, Lock, Star, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/store/ProductCard";
import { getBestSellers, getNewArrivals } from "@/lib/catalog";
import { categories } from "@/data/catalog";
import { site } from "@/lib/site";

export default function Home() {
  const best = getBestSellers();
  const newest = getNewArrivals().slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1800&q=80"
            alt="Virtual reality headset in a dark premium setting"
            className="w-full h-full object-cover opacity-35"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/85 to-[#09090b]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-[#09090b]/40" />
        </div>
        <div className="container-shell relative py-20 md:py-28 lg:py-32">
          <div className="max-w-2xl">
            <p className="eyebrow mb-5">Premium VR accessories</p>
            <h1 className="display-title mb-6">
              Upgrade Your <span className="text-accent-2">Reality.</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-300 leading-relaxed max-w-xl mb-8">
              Discover premium VR accessories, gaming essentials and innovative technology designed to elevate every virtual experience.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/shop" className="btn btn-primary">
                Shop VR Accessories <ArrowRight size={16} />
              </Link>
              <Link href="/meta-quest-3-accessories" className="btn btn-secondary">
                Explore Meta Quest
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
              <span className="inline-flex items-center gap-2"><BadgeCheck size={16} className="text-accent-2" /> Curated for compatibility</span>
              <span className="inline-flex items-center gap-2"><Lock size={16} className="text-accent-2" /> Secure checkout</span>
              <span className="inline-flex items-center gap-2"><Truck size={16} className="text-accent-2" /> Delivery across Pakistan</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-b border-line bg-[#0d0d10]">
        <div className="container-shell py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: ShieldCheck, title: "Quality-focused selection", text: "Products chosen for fit, comfort, and real use." },
            { icon: BadgeCheck, title: "Transparent compatibility", text: "Device support clearly listed on every product." },
            { icon: Lock, title: "Secure checkout", text: "Your details are handled with care and encryption." },
            { icon: Headset, title: "Customer support", text: "Help before and after your order." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-3">
              <div className="h-10 w-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                <Icon size={18} className="text-accent-2" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{title}</p>
                <p className="text-xs text-muted mt-1 leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured categories */}
      <section className="section-pad">
        <div className="container-shell">
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <p className="eyebrow mb-3">Shop by category</p>
              <h2 className="section-title">Built for every part of your setup.</h2>
            </div>
            <Link href="/shop" className="hidden md:inline-flex items-center gap-2 text-sm text-accent-2 hover:text-accent transition-colors">
              View all <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.slice(0, 10).map((c) => (
              <Link key={c.slug} href={`/${c.slug}`} className="group relative rounded-2xl overflow-hidden border border-line bg-surface min-h-[180px] md:min-h-[220px] flex items-end">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:opacity-70 group-hover:scale-[1.03] transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="relative p-4">
                  <p className="text-sm font-semibold leading-snug">{c.name}</p>
                  <p className="text-xs text-zinc-300 mt-1 inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">Shop <ChevronRight size={12} /></p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section className="section-pad pt-0">
        <div className="container-shell">
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <p className="eyebrow mb-3">Best sellers</p>
              <h2 className="section-title">Trusted picks for VR players.</h2>
              <p className="text-muted mt-3 max-w-2xl">Popular accessories chosen for comfort, protection, and a better in-headset experience.</p>
            </div>
            <Link href="/best-sellers" className="hidden md:inline-flex items-center gap-2 text-sm text-accent-2 hover:text-accent transition-colors">
              Shop best sellers <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid-products">
            {best.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Feature banner */}
      <section className="border-y border-line bg-[#101014]">
        <div className="container-shell grid lg:grid-cols-2 gap-10 items-center py-14 lg:py-0">
          <div className="lg:py-16">
            <p className="eyebrow mb-3">Made for Meta Quest</p>
            <h2 className="section-title mb-5">Comfort. Power. Protection. <span className="text-accent-2">Ready when you are.</span></h2>
            <p className="text-muted leading-relaxed max-w-xl mb-7">
              From elite straps and charging docks to travel cases and controller grips, every product in our catalog is selected to solve a real VR pain point. We focus on clear compatibility, honest descriptions, and gear that earns its place in your setup.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/meta-quest-3-accessories" className="btn btn-primary">Shop Quest 3</Link>
              <Link href="/meta-quest-3s-accessories" className="btn btn-secondary">Shop Quest 3S</Link>
            </div>
          </div>
          <div className="relative min-h-[320px] lg:min-h-[520px] rounded-2xl lg:rounded-none overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1200&q=80" alt="VR headset setup with premium lighting" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#101014] via-transparent to-transparent lg:block hidden" />
          </div>
        </div>
      </section>

      {/* Shop by device */}
      <section className="section-pad">
        <div className="container-shell">
          <div className="mb-10">
            <p className="eyebrow mb-3">Shop by device</p>
            <h2 className="section-title">Find the right fit for your headset.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { name: "Meta Quest 3", href: "/meta-quest-3-accessories", image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1000&q=80", desc: "Accessories built for Quest 3 performance and comfort." },
              { name: "Meta Quest 3S", href: "/meta-quest-3s-accessories", image: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?auto=format&fit=crop&w=1000&q=80", desc: "Essential add-ons for the Quest 3S experience." },
              { name: "All Compatible Gear", href: "/shop", image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?auto=format&fit=crop&w=1000&q=80", desc: "Browse accessories across supported VR devices." },
            ].map((d) => (
              <Link key={d.name} href={d.href} className="group relative rounded-2xl overflow-hidden border border-line min-h-[320px] flex items-end">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.image} alt={d.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-75 group-hover:scale-[1.02] transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="relative p-6">
                  <p className="text-2xl font-semibold tracking-tight mb-2">{d.name}</p>
                  <p className="text-sm text-zinc-300 mb-4 max-w-xs">{d.desc}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-accent-2">Shop now <ArrowRight size={15} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New arrivals */}
      <section className="section-pad pt-0">
        <div className="container-shell">
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <p className="eyebrow mb-3">New arrivals</p>
              <h2 className="section-title">Fresh gear for your next session.</h2>
            </div>
            <Link href="/new-arrivals" className="hidden md:inline-flex items-center gap-2 text-sm text-accent-2 hover:text-accent transition-colors">
              View all <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid-products">
            {newest.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Why shop with us */}
      <section className="section-pad bg-[#0d0d11] border-y border-line">
        <div className="container-shell">
          <div className="max-w-2xl mb-10">
            <p className="eyebrow mb-3">Why shop with us</p>
            <h2 className="section-title">A VR store built on trust, not hype.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Clear product information", text: "Honest descriptions, visible compatibility, and practical specs so you know what you're buying." },
              { title: "Secure checkout", text: "Encrypted connections and trusted payment options. We never store full card details on our servers." },
              { title: "Transparent policies", text: "Shipping, returns, and warranty terms are published plainly — no surprises after purchase." },
              { title: "Responsive support", text: "Questions about fit or setup? Our team helps you choose the right accessory." },
            ].map((item) => (
              <div key={item.title} className="surface p-6">
                <div className="h-10 w-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-4">
                  <Star size={18} className="text-accent-2" />
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews / trust note (no fake reviews) */}
      <section className="section-pad">
        <div className="container-shell grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="eyebrow mb-3">Customer feedback</p>
            <h2 className="section-title mb-4">Real reviews, when they&apos;re real.</h2>
            <p className="text-muted leading-relaxed max-w-xl mb-6">
              We don&apos;t publish fabricated testimonials. As orders are fulfilled, verified customer reviews will appear on product pages. If you&apos;ve purchased from us, we&apos;d love your honest feedback.
            </p>
            <Link href="/contact" className="btn btn-secondary">Get in touch</Link>
          </div>
          <div className="surface p-8">
            <p className="text-sm font-semibold text-accent-2 mb-3">Our commitment</p>
            <blockquote className="text-lg leading-relaxed text-zinc-200 mb-4">
              &ldquo;We&apos;d rather earn trust with clear compatibility info, fair policies, and responsive support than fill a page with made-up quotes.&rdquo;
            </blockquote>
            <p className="text-sm text-muted">— {site.name} team</p>
            <div className="mt-6 pt-6 border-t border-line grid grid-cols-3 gap-4 text-center">
              <div><p className="text-2xl font-semibold text-foreground">100%</p><p className="text-xs text-muted mt-1">Genuine products focus</p></div>
              <div><p className="text-2xl font-semibold text-foreground">PKR</p><p className="text-xs text-muted mt-1">Local pricing clarity</p></div>
              <div><p className="text-2xl font-semibold text-foreground">Real</p><p className="text-xs text-muted mt-1">Verified reviews only</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-pad pt-0">
        <div className="container-shell">
          <div className="rounded-2xl border border-line bg-gradient-to-r from-accent/10 via-[#141418] to-[#141418] p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="eyebrow mb-3">Stay in the loop</p>
              <h2 className="section-title mb-3">Get VR drops, deals, and setup guides.</h2>
              <p className="text-muted">Occasional emails. No spam. Unsubscribe anytime.</p>
            </div>
            <form action="/api/newsletter" method="POST" className="w-full max-w-md flex flex-col sm:flex-row gap-3">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input id="newsletter-email" name="email" type="email" required placeholder="you@example.com" className="input flex-1" />
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
