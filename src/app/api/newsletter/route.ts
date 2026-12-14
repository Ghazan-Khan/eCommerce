import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const form = await req.formData().catch(() => null);
    const body = form ? { email: String(form.get("email") || "") } : await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }
    await prisma.newsletterSubscriber.upsert({ where: { email }, update: {}, create: { email } });
    if (form) return NextResponse.redirect(new URL("/?subscribed=1", req.url));
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not subscribe" }, { status: 500 });
  }
}
