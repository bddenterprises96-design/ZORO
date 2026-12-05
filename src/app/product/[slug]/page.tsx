import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import AddToCartButton from "@/components/cart/AddToCartButton";
import Container from "@/components/ui/Container";
import { getProductBySlug } from "@/lib/catalog";
import { formatPrice } from "@/lib/utils";

export default function ProductPage({
  params,
}: PageProps<"/product/[slug]">) {
  return (
    <Suspense fallback={<main className="py-10 text-center text-slate-600">Loading product…</main>}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({
  params,
}: {
  params: PageProps<"/product/[slug]">["params"];
}) {
  await connection();
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const stock = product.stock ?? 0;

  return (
    <main className="py-10">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-600">
          <Link className="hover:text-[#087b8c]" href="/products">Products</Link>
          <span className="mx-2">/</span>
          <Link className="hover:text-[#087b8c]" href={`/category/${product.categorySlug}`}>
            {product.categoryName}
          </Link>
        </nav>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="relative aspect-square rounded-lg bg-white p-6">
            <Image
              alt={product.name}
              className="object-contain"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              src={product.image}
            />
          </div>
          <div className="py-2">
            <p className="text-sm font-bold uppercase tracking-wide text-[#087b8c]">
              {product.brand} · {product.categoryName}
            </p>
            <h1 className="mt-3 text-3xl font-bold text-slate-950">{product.name}</h1>
            <p className="mt-5 leading-7 text-slate-600">{product.description}</p>
            <p className="mt-6 text-2xl font-bold text-[#075367]">{formatPrice(product.price)}</p>
            <p className="mt-2 text-sm text-slate-600">
              {stock > 0 ? `${stock} available` : "Currently out of stock"}
            </p>
            <div className="mt-6 max-w-sm">
              <AddToCartButton disabled={stock === 0} productSlug={product.slug} />
            </div>
            <dl className="mt-8 grid max-w-sm grid-cols-2 gap-3 border-t border-slate-200 pt-5 text-sm">
              <dt className="text-slate-500">SKU</dt>
              <dd className="text-right font-medium">{product.sku}</dd>
              <dt className="text-slate-500">Category</dt>
              <dd className="text-right font-medium">{product.categoryName}</dd>
            </dl>
          </div>
        </div>
      </Container>
    </main>
  );
}
