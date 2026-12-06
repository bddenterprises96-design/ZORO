import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import ProductFilters from "@/components/products/ProductFilters";
import ProductGrid from "@/components/products/ProductGrid";
import Container from "@/components/ui/Container";
import { getCategories, getProducts } from "@/lib/catalog";

export default function ProductsPage() {
  return (
    <Suspense fallback={<main className="py-12 text-center text-slate-600">Loading products…</main>}>
      <ProductsContent />
    </Suspense>
  );
}

async function ProductsContent() {
  await connection();
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <main className="py-12">
      <Container>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h1 className="text-3xl font-bold">All products</h1>
          <Link className="text-sm font-semibold text-[#087b8c] underline" href="/quick-order">
            Quick order by SKU
          </Link>
        </div>
        <ProductFilters categories={categories} />
        <p className="mt-5 text-sm text-slate-500">{products.length} products available</p>
        <div className="mt-8">
          <ProductGrid products={products} showAddToCart />
        </div>
      </Container>
    </main>
  );
}
