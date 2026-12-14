import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { z } from "zod";

const schema = z.object({ orderNumber: z.string().min(3), status: z.enum(["PENDING","PROCESSING","SHIPPED","DELIVERED","CANCELLED","REFUNDED"]) });

export async function POST(req: Request) {
  const user = await getSession();
  if (!user || user.role !== "ADMIN") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  const order = await prisma.order.update({ where: { orderNumber: parsed.data.orderNumber }, data: { status: parsed.data.status } });
  return NextResponse.json({ ok: true, order: { orderNumber: order.orderNumber, status: order.status } });
}