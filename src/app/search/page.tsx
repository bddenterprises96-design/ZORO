import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import Container from "@/components/ui/Container";
import Input from "@/components/ui/Input";
import ProductGrid from "@/components/products/ProductGrid";
import { getProducts } from "@/lib/catalog";

export default function SearchPage({
  searchParams,
}: PageProps<"/search">) {
  return (
    <Suspense
      fallback={
        <main className="py-12">
          <Container>
            <h1 className="text-3xl font-bold">Search products</h1>
          </Container>
        </main>
      }
    >
      <SearchResults searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchResults({
  searchParams,
}: {
  searchParams: PageProps<"/search">["searchParams"];
}) {
  await connection();
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const products = query ? await getProducts() : [];
  const results = products.filter((product) =>
    `${product.name} ${product.sku ?? ""} ${product.brand ?? ""} ${product.description}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  return (
    <main className="py-12">
      <Container>
        <h1 className="mb-6 text-3xl font-bold">Search products</h1>
        <form action="/search" className="mb-8 flex max-w-xl items-end gap-3">
          <Input
            className="w-full"
            label="Search"
            name="q"
            defaultValue={query}
            placeholder="Try cordless drill"
          />
          <button className="rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white">
            Search
          </button>
        </form>
        {query ? (
          <>
            <h2 className="mb-5 text-lg font-semibold">
              Results for “{query}”
            </h2>
            <ProductGrid products={results} showAddToCart />
          </>
        ) : (
          <p className="text-slate-600">
            Enter a search term to find products.{" "}
            <Link className="text-orange-700 underline" href="/products">
              Browse all products
            </Link>
          </p>
        )}
      </Container>
    </main>
  );
}
