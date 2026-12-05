import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/db";
import type { Product } from "@/types/product";

function toProduct(product: {
  id: string;
  sku: string;
  slug: string;
  name: string;
  description: string;
  brand: string;
  priceCents: number;
  image: string;
  stock: number;
  category: { slug: string; name: string };
}): Product {
  return {
    id: product.id,
    sku: product.sku,
    slug: product.slug,
    name: product.name,
    description: product.description,
    brand: product.brand,
    price: product.priceCents / 100,
    priceCents: product.priceCents,
    image: product.image,
    stock: product.stock,
    categorySlug: product.category.slug,
    categoryName: product.category.name,
  };
}

export async function getProducts() {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const products = await prisma.product.findMany({
    where: { active: true, category: { active: true } },
    include: { category: { select: { slug: true, name: true } } },
    orderBy: { name: "asc" },
  });

  return products.map(toProduct);
}

export async function getProductBySlug(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const product = await prisma.product.findFirst({
    where: { slug, active: true, category: { active: true } },
    include: { category: { select: { slug: true, name: true } } },
  });

  return product ? toProduct(product) : null;
}

export async function getCategories() {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  return prisma.category.findMany({
    where: { active: true },
    select: { id: true, slug: true, name: true, description: true },
    orderBy: { name: "asc" },
  });
}

export async function getCategoryBySlug(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const category = await prisma.category.findFirst({
    where: { slug, active: true },
    select: { id: true, slug: true, name: true, description: true },
  });

  return category;
}

export async function getProductsByCategory(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const products = await prisma.product.findMany({
    where: {
      active: true,
      category: { slug, active: true },
    },
    include: { category: { select: { slug: true, name: true } } },
    orderBy: { name: "asc" },
  });

  return products.map(toProduct);
}

export async function getBrands() {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const products = await prisma.product.findMany({
    where: { active: true, category: { active: true } },
    select: { brand: true },
    distinct: ["brand"],
    orderBy: { brand: "asc" },
  });

  return products.map((product) => product.brand);
}

export async function getProductsByBrand(brandName: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const products = await prisma.product.findMany({
    where: {
      active: true,
      brand: brandName,
      category: { active: true },
    },
    include: { category: { select: { slug: true, name: true } } },
    orderBy: { name: "asc" },
  });

  return products.map(toProduct);
}

export { toProduct };
