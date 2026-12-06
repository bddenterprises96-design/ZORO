import { hash } from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { categories } from "../src/data/categories";
import { products } from "../src/data/products";
import { SITE_NAME } from "../src/lib/constants";

const prisma = new PrismaClient();

async function seed() {
  const categoryIds = new Map<string, string>();

  for (const category of categories) {
    const saved = await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        description: category.description,
        active: true,
      },
      create: {
        slug: category.slug,
        name: category.name,
        description: category.description,
      },
      select: { id: true },
    });

    categoryIds.set(category.slug, saved.id);
  }

  for (const product of products) {
    const categoryId = categoryIds.get(product.categorySlug);
    if (!categoryId) {
      throw new Error(`Unknown category for product "${product.slug}".`);
    }

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        name: product.name,
        description: product.description,
        brand: product.brand ?? SITE_NAME,
        priceCents: Math.round(product.price * 100),
        image: product.image,
        categoryId,
        active: true,
      },
      create: {
        sku: product.id.toUpperCase(),
        slug: product.slug,
        name: product.name,
        description: product.description,
        brand: product.brand ?? SITE_NAME,
        priceCents: Math.round(product.price * 100),
        image: product.image,
        stock: 50,
        categoryId,
      },
    });
  }

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (adminEmail && adminPassword) {
    if (adminPassword.length < 12) {
      throw new Error("ADMIN_PASSWORD must contain at least 12 characters.");
    }

    await prisma.user.upsert({
      where: { email: adminEmail },
      update: {
        role: "ADMIN",
        passwordHash: await hash(adminPassword, 12),
      },
      create: {
        name: "Store administrator",
        email: adminEmail,
        passwordHash: await hash(adminPassword, 12),
        role: "ADMIN",
      },
    });
  }
}

seed()
  .catch((error: unknown) => {
    console.error("Database seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
