import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import Link from "next/link";
import ProductFilters from "@/components/products/ProductFilters";
import ProductGrid from "@/components/products/ProductGrid";
import Container from "@/components/ui/Container";
import {
  getCategories,
  getCategoryBySlug,
  getProductsByCategory,
} from "@/lib/catalog";

export default function CategoryPage({
  params,
}: PageProps<"/category/[slug]">) {
  return (
    <Suspense fallback={<main className="py-10 text-center text-slate-600">Loading category…</main>}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({
  params,
}: {
  params: PageProps<"/category/[slug]">["params"];
}) {
  await connection();
  const { slug } = await params;
  const [category, categoryProducts, categories] = await Promise.all([
    getCategoryBySlug(slug),
    getProductsByCategory(slug),
    getCategories(),
  ]);
  if (!category) notFound();

  return (
    <main className="py-10">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-500">
          <Link className="hover:text-[#087b8c]" href="/categories">Departments</Link>
          <span className="mx-2">/</span>
          <span aria-current="page" className="text-slate-800">{category.name}</span>
        </nav>
        <section className="rounded-xl bg-gradient-to-r from-[#073d4a] to-[#087b8c] px-6 py-8 text-white sm:px-9 sm:py-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-100">Shop by department</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{category.name}</h1>
          <p className="mt-3 max-w-2xl leading-6 text-white/85">{category.description}</p>
          <p className="mt-5 text-sm font-semibold text-white/90">
            {categoryProducts.length} products available
          </p>
        </section>
        <div className="mt-8 grid gap-8 lg:grid-cols-[230px_minmax(0,1fr)]">
          <aside className="h-fit rounded-lg border border-slate-200 bg-white p-4">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-800">
              Departments
            </h2>
            <ProductFilters
              categories={categories}
              currentSlug={slug}
              vertical
            />
          </aside>
          <section aria-labelledby="category-products-title">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-950" id="category-products-title">
                  {category.name} products
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Showing {categoryProducts.length} items
                </p>
              </div>
              <Link className="text-sm font-semibold text-[#087b8c] underline" href="/quick-order">
                Quick order by SKU
              </Link>
            </div>
            <ProductGrid products={categoryProducts} showAddToCart />
          </section>
        </div>
      </Container>
    </main>
  );
}
