import Link from "next/link";
import { products } from "@/data/products";
import ProductGrid from "@/components/products/ProductGrid";
import Container from "@/components/ui/Container";

export default function FeaturedProducts() {
  return (
    <section className="bg-[#f3f6f7] py-10">
      <Container>
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#087b8c]">Customer favorites</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Popular picks</h2>
          </div>
          <Link className="text-sm font-bold text-[#075367] hover:underline" href="/products">
            Shop all products →
          </Link>
        </div>
        <ProductGrid products={products.slice(0, 3)} />
      </Container>
    </section>
  );
}
