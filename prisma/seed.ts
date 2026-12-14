import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { products, categories } from "../src/data/catalog";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@vrstore.pk";
  const existing = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (!existing) {
    await prisma.user.create({
      data: {
        name: "Store Admin",
        email: adminEmail,
        passwordHash: await bcrypt.hash("Admin123!@#", 10),
        role: "ADMIN",
      },
    });
    console.log("Created admin:", adminEmail);
  }

  for (const [i, c] of categories.entries()) {
    await prisma.category.upsert({
      where: { slug: c.slug },
      update: { name: c.name, description: c.description, image: c.image, sortOrder: i },
      create: { name: c.name, slug: c.slug, description: c.description, image: c.image, sortOrder: i },
    });
  }

  for (const p of products) {
    const cat = await prisma.category.findUnique({ where: { slug: p.categorySlug } });
    if (!cat) continue;
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        name: p.name, sku: p.sku, brand: p.brand, categoryId: cat.id,
        shortDescription: p.shortDescription, description: p.description,
        price: p.price, salePrice: p.salePrice ?? null, stock: p.stock,
        featured: p.featured, bestSeller: p.bestSeller, newArrival: p.newArrival,
        images: JSON.stringify(p.images), specs: JSON.stringify(p.specs), compatibility: JSON.stringify(p.compatibility),
        warranty: p.warranty ?? null, shippingInfo: p.shippingInfo ?? null,
      },
      create: {
        name: p.name, slug: p.slug, sku: p.sku, brand: p.brand, categoryId: cat.id,
        shortDescription: p.shortDescription, description: p.description,
        price: p.price, salePrice: p.salePrice ?? null, stock: p.stock,
        featured: p.featured, bestSeller: p.bestSeller, newArrival: p.newArrival,
        images: JSON.stringify(p.images), specs: JSON.stringify(p.specs), compatibility: JSON.stringify(p.compatibility),
        warranty: p.warranty ?? null, shippingInfo: p.shippingInfo ?? null,
      },
    });
  }

  const coupon = await prisma.coupon.findUnique({ where: { code: "WELCOME10" } });
  if (!coupon) {
    await prisma.coupon.create({ data: { code: "WELCOME10", type: "percent", value: 10, minOrder: 5000, active: true } });
  }
  console.log("Seed complete.");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(async () => { await prisma.$disconnect(); });
