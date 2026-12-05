import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import Container from "@/components/ui/Container";
import { getCategories, getProducts } from "@/lib/catalog";

export default function CategoriesPage() {
  return (
    <Suspense fallback={<main className="py-8 text-center text-slate-600">Loading departments…</main>}>
      <CategoriesContent />
    </Suspense>
  );
}

async function CategoriesContent() {
  await connection();
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const productCounts = new Map<string, number>();
  for (const product of products) {
    productCounts.set(
      product.categorySlug,
      (productCounts.get(product.categorySlug) ?? 0) + 1,
    );
  }

  return (
    <main className="py-8">
      <Container>
        <h1 className="text-3xl font-bold text-slate-950">Shop by category</h1>
        <p className="mt-2 text-slate-600">Explore supplies by department.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              className="rounded-lg border border-slate-200 bg-white p-6 transition hover:border-[#087b8c] hover:shadow-sm"
              href={`/category/${category.slug}`}
              key={category.id}
            >
              <h2 className="text-lg font-bold text-[#075367]">{category.name}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{category.description}</p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  {productCounts.get(category.slug) ?? 0} products
                </span>
                <span className="text-sm font-bold text-[#087b8c]">Shop department →</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}
