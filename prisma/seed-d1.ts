import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { categories } from "../src/data/categories";
import { products } from "../src/data/products";
import { SITE_NAME } from "../src/lib/constants";

function sql(value: string | number | boolean) {
  if (typeof value === "number") return String(value);
  if (typeof value === "boolean") return value ? "1" : "0";
  return `'${value.replaceAll("'", "''")}'`;
}

const statements = categories.map((category) => {
  const id = `category-${category.slug}`;
  return `INSERT INTO "Category" ("id", "slug", "name", "description", "active", "createdAt", "updatedAt")
VALUES (${sql(id)}, ${sql(category.slug)}, ${sql(category.name)}, ${sql(category.description)}, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT("slug") DO UPDATE SET "name" = excluded."name", "description" = excluded."description", "active" = 1, "updatedAt" = CURRENT_TIMESTAMP;`;
});

for (const product of products) {
  const categoryId = `category-${product.categorySlug}`;
  statements.push(
    `INSERT INTO "Product" ("id", "sku", "slug", "name", "description", "brand", "priceCents", "image", "stock", "active", "categoryId", "createdAt", "updatedAt")
VALUES (${sql(`product-${product.slug}`)}, ${sql(product.id.toUpperCase())}, ${sql(product.slug)}, ${sql(product.name)}, ${sql(product.description)}, ${sql(product.brand ?? SITE_NAME)}, ${Math.round(product.price * 100)}, ${sql(product.image)}, 50, 1, ${sql(categoryId)}, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT("slug") DO UPDATE SET "name" = excluded."name", "description" = excluded."description", "brand" = excluded."brand", "priceCents" = excluded."priceCents", "image" = excluded."image", "categoryId" = excluded."categoryId", "active" = 1, "updatedAt" = CURRENT_TIMESTAMP;`,
  );
}

const outputDirectory = resolve(".wrangler");

async function main() {
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(resolve(outputDirectory, "seed.sql"), `${statements.join("\n\n")}\n`);
  console.log(
    `Generated D1 seed SQL for ${categories.length} categories and ${products.length} products.`,
  );
}

main().catch((error: unknown) => {
  console.error("D1 catalog seed generation failed:", error);
  process.exitCode = 1;
});
