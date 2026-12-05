import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

const guides = [
  { category: "HOW-TO GUIDES", title: "A complete guide to choosing the right power tools", image: "/images/products/cordless-drill.svg" },
  { category: "BUYING GUIDES", title: "How to choose work gloves for your team", image: "/images/products/work-gloves.svg" },
  { category: "HOW-TO GUIDES", title: "Build a dependable workshop toolkit", image: "/images/products/mechanics-tool-set.svg" },
  { category: "BUYING GUIDES", title: "Plan a safer, better-equipped workspace", image: "/images/products/work-gloves.svg" },
];

export default function BuyingGuides() {
  return (
    <section className="py-10">
      <Container>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-bold text-slate-900">Trending guides</h2>
          <Link className="text-sm font-semibold text-[#075367] hover:underline" href="/about">Explore our resource hub →</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {guides.map((guide) => (
            <Link className="overflow-hidden border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-md" href="/products" key={guide.title}>
              <div className="relative h-44 bg-[#e7eff0]">
                <Image alt="" className="object-contain p-3" fill sizes="(max-width: 768px) 100vw, 33vw" src={guide.image} />
              </div>
              <div className="p-4">
                <p className="text-[9px] font-bold tracking-[0.12em] text-[#087b8c]">{guide.category}</p>
                <h3 className="mt-2 font-bold leading-snug text-slate-900">{guide.title}</h3>
                <span className="mt-3 inline-block text-xs font-bold text-[#075367]">Read guide →</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
