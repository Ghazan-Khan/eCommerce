import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getProductBySlug } from "@/lib/catalog";
import { z } from "zod";

const itemSchema = z.object({ slug: z.string(), quantity: z.number().int().min(1).max(20) });
const schema = z.object({
  customerName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  shippingLine1: z.string().min(3),
  shippingLine2: z.string().optional().default(""),
  shippingCity: z.string().min(2),
  shippingState: z.string().min(2),
  shippingPostal: z.string().min(3),
  shippingCountry: z.string().min(2).default("Pakistan"),
  billingSameAsShipping: z.boolean().default(true),
  billingLine1: z.string().optional().default(""),
  billingCity: z.string().optional().default(""),
  billingState: z.string().optional().default(""),
  billingPostal: z.string().optional().default(""),
  billingCountry: z.string().optional().default("Pakistan"),
  paymentMethod: z.enum(["cod", "bank_transfer", "card"]),
  couponCode: z.string().optional().default(""),
  notes: z.string().optional().default(""),
  items: z.array(itemSchema).min(1),
});

function orderNumber() {
  const d = new Date();
  const ymd = d.toISOString().slice(0,10).replace(/-/g,"");
  const rand = Math.random().toString(36).toUpperCase().slice(2,8);
  return `VR-${ymd}-${rand}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Please check your details and try again." }, { status: 400 });
    const data = parsed.data;

    // Validate items against catalog (source of truth for price/stock)
    const lines = [];
    for (const item of data.items) {
      const p = getProductBySlug(item.slug);
      if (!p) return NextResponse.json({ error: `Product not found: ${item.slug}` }, { status: 400 });
      if (p.stock < item.quantity) return NextResponse.json({ error: `Insufficient stock for ${p.name}.` }, { status: 400 });
      const price = p.salePrice ?? p.price;
      lines.push({ productSlug: p.slug, name: p.name, sku: p.sku, price, quantity: item.quantity, image: p.image });
    }

    const subtotal = lines.reduce((n, l) => n + l.price * l.quantity, 0);
    let discount = 0;
    let couponCode: string | null = null;
    if (data.couponCode) {
      const c = await prisma.coupon.findUnique({ where: { code: data.couponCode.toUpperCase() } });
      const now = new Date();
      if (c && c.active && (!c.startsAt || c.startsAt <= now) && (!c.endsAt || c.endsAt >= now) && subtotal >= c.minOrder && (!c.usageLimit || c.usedCount < c.usageLimit)) {
        discount = c.type === "percent" ? Math.round(subtotal * (c.value / 100)) : c.value;
        discount = Math.min(discount, subtotal);
        couponCode = c.code;
      }
    }
    const shippingCost = subtotal >= 15000 ? 0 : 500;
    const tax = 0; // tax config placeholder
    const total = Math.max(0, subtotal - discount + shippingCost + tax);

    if (data.paymentMethod === "card") {
      const hasStripe = !!process.env.STRIPE_SECRET_KEY;
      if (!hasStripe) {
        return NextResponse.json({ error: "Card payments are not configured yet. Please choose Cash on Delivery or Bank Transfer, or contact support." }, { status: 400 });
      }
      // Stripe integration placeholder: real implementation would create a PaymentIntent/session via Stripe API.
      return NextResponse.json({ error: "Card payment integration requires server-side Stripe setup. See README for configuration." }, { status: 400 });
    }

    const paymentStatus = data.paymentMethod === "cod" ? "COD_PENDING" : "PENDING";

    // Resolve products in DB for relation; fall back to name-only if missing
    const dbProducts = await prisma.product.findMany({ where: { slug: { in: lines.map(l => l.productSlug) } } });
    const bySlug = new Map(dbProducts.map(p => [p.slug, p]));

    const order = await prisma.order.create({
      data: {
        orderNumber: orderNumber(),
        email: data.email.toLowerCase(),
        phone: data.phone,
        customerName: data.customerName,
        shippingLine1: data.shippingLine1,
        shippingLine2: data.shippingLine2 || null,
        shippingCity: data.shippingCity,
        shippingState: data.shippingState,
        shippingPostal: data.shippingPostal,
        shippingCountry: data.shippingCountry,
        billingSameAsShipping: data.billingSameAsShipping,
        billingLine1: data.billingSameAsShipping ? data.shippingLine1 : (data.billingLine1 || null),
        billingCity: data.billingSameAsShipping ? data.shippingCity : (data.billingCity || null),
        billingState: data.billingSameAsShipping ? data.shippingState : (data.billingState || null),
        billingPostal: data.billingSameAsShipping ? data.shippingPostal : (data.billingPostal || null),
        billingCountry: data.billingSameAsShipping ? data.shippingCountry : (data.billingCountry || null),
        subtotal, shippingCost, discount, tax, total, currency: "PKR",
        status: "PENDING",
        paymentStatus,
        paymentMethod: data.paymentMethod,
        couponCode,
        notes: data.notes || null,
        items: {
          create: lines.map(l => {
            const dbp = bySlug.get(l.productSlug);
            if (!dbp) throw new Error("Product record missing in database. Run db seed.");
            return {
              productId: dbp.id,
              name: l.name,
              sku: l.sku,
              price: l.price,
              quantity: l.quantity,
              image: l.image,
            };
          })
        }
      },
    });

    // decrement stock in DB (best-effort) and coupon usage
    for (const l of lines) {
      const dbp = bySlug.get(l.productSlug);
      if (dbp) await prisma.product.update({ where: { id: dbp.id }, data: { stock: Math.max(0, dbp.stock - l.quantity) } });
    }
    if (couponCode) {
      await prisma.coupon.update({ where: { code: couponCode }, data: { usedCount: { increment: 1 } } }).catch(()=>{});
    }

    return NextResponse.json({ ok: true, orderNumber: order.orderNumber, total: order.total, paymentMethod: order.paymentMethod });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not place order. Please try again." }, { status: 500 });
  }
}
