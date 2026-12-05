import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import Container from "@/components/ui/Container";

const highlights = [
  { title: "Recently viewed and more", product: products[0], note: "Popular in power tools" },
  { title: "New at My Store", product: products[1], note: "Explore new arrivals" },
  { title: "Stock up on essentials", product: products[2], note: "Workplace favorites" },
  { title: "Most purchased this month", product: products[0], note: "Customer top pick" },
];

export default function StoreHighlights() {
  return (
    <section className="pb-9">
      <Container>
        <div className="grid gap-3 rounded-lg bg-[#075367] p-3 sm:grid-cols-2 xl:grid-cols-4">
          {highlights.map(({ title, product, note }) => (
            <article className="flex min-h-36 items-center gap-3 rounded bg-white p-3" key={title}>
              <div className="min-w-0 flex-1">
                <h2 className="border-b border-slate-200 pb-2 text-[13px] font-bold text-slate-900">{title}</h2>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400">{note}</p>
                <Link className="mt-1 block line-clamp-2 text-[12px] font-semibold text-[#075367] hover:underline" href={`/product/${product.slug}`}>
                  {product.name}
                </Link>
                <span className="mt-2 inline-flex rounded border border-[#087b8c] px-2 py-1 text-[10px] font-bold text-[#075367]">
                  Shop now
                </span>
              </div>
              <Link className="relative h-24 w-24 shrink-0" href={`/product/${product.slug}`}>
                <Image src={product.image} alt={product.name} fill sizes="96px" className="object-contain" />
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
