import { products } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";
import Container from "@/components/ui/Container";
import Link from "next/link";

export default function BestSellers() {
  return (
    <section className="py-10">
      <Container>
        <div className="rounded-lg bg-[#075367] p-4 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-4 text-white">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-200">Customer favorites</p>
              <h2 className="mt-1 text-xl font-bold sm:text-2xl">Popular products for your business</h2>
            </div>
            <Link className="text-xs font-bold hover:underline" href="/products">View all products →</Link>
          </div>
          <div className="flex snap-x gap-3 overflow-x-auto pb-2 xl:grid xl:grid-cols-6 xl:overflow-visible">
            {products.map((product) => (
              <div className="w-44 shrink-0 snap-start xl:w-auto" key={product.id}>
                <ProductCard compact product={product} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
