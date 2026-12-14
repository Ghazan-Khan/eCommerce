import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { orderNumber, email } = await req.json();
    if (!orderNumber || !email) return NextResponse.json({ error: "Order number and email are required." }, { status: 400 });
    const order = await prisma.order.findFirst({
      where: { orderNumber: String(orderNumber).trim().toUpperCase(), email: String(email).trim().toLowerCase() },
      include: { items: true },
    });
    if (!order) return NextResponse.json({ error: "Order not found. Check your order number and email." }, { status: 404 });
    return NextResponse.json({ order: {
      orderNumber: order.orderNumber,
      status: order.status,
      paymentStatus: order.paymentStatus,
      paymentMethod: order.paymentMethod,
      total: order.total,
      currency: order.currency,
      createdAt: order.createdAt,
      customerName: order.customerName,
      shippingCity: order.shippingCity,
      shippingCountry: order.shippingCountry,
      trackingNumber: order.trackingNumber,
      items: order.items.map(i => ({ name: i.name, quantity: i.quantity, price: i.price })),
    }});
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not look up order." }, { status: 500 });
  }
}
