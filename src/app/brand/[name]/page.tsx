import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import ProductGrid from "@/components/products/ProductGrid";
import Container from "@/components/ui/Container";
import { getBrands, getProductsByBrand } from "@/lib/catalog";

export default function BrandPage({
  params,
}: PageProps<"/brand/[name]">) {
  return (
    <Suspense fallback={<main className="py-10 text-center text-slate-600">Loading brand…</main>}>
      <BrandContent params={params} />
    </Suspense>
  );
}

async function BrandContent({
  params,
}: {
  params: PageProps<"/brand/[name]">["params"];
}) {
  await connection();
  const { name: brandSlug } = await params;
  const brands = await getBrands();
  const brand = brands.find(
    (candidate) =>
      candidate.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") ===
      brandSlug.toLowerCase(),
  );
  if (!brand) notFound();

  const products = await getProductsByBrand(brand);
  return (
    <main className="py-10">
      <Container>
        <p className="text-sm font-bold uppercase tracking-wide text-[#087b8c]">Shop by brand</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">{brand}</h1>
        <p className="mb-6 mt-2 text-slate-600">{products.length} product(s)</p>
        <ProductGrid products={products} showAddToCart />
      </Container>
    </main>
  );
}
