import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const orders = await prisma.order.findMany({ where: { email: user.email }, orderBy: { createdAt: "desc" }, include: { items: true } });
  return NextResponse.json({ orders: orders.map(o => ({ orderNumber: o.orderNumber, status: o.status, paymentStatus: o.paymentStatus, total: o.total, currency: o.currency, createdAt: o.createdAt, items: o.items.map(i=>({name:i.name,quantity:i.quantity,price:i.price})) })) });
}