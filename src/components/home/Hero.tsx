import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

const offers = [
  {
    eyebrow: "TOOLS & MACHINING",
    title: "Get the job done right",
    detail: "Explore tools for your workshop.",
    image: "/images/products/cordless-drill.svg",
    tone: "from-[#062f3a] to-[#0b6975]",
  },
  {
    eyebrow: "WORKPLACE SAFETY",
    title: "Look after your people",
    detail: "Shop safety essentials.",
    image: "/images/products/work-gloves.svg",
    tone: "from-[#17323d] to-[#315d64]",
  },
  {
    eyebrow: "SHIPPING & PACKAGING",
    title: "Pack, ship, and organize",
    detail: "Find dependable shipping supplies.",
    image: "/images/products/mechanics-tool-set.svg",
    tone: "from-[#112c47] to-[#126c80]",
  },
  {
    eyebrow: "FACILITY MAINTENANCE",
    title: "Keep business moving",
    detail: "Explore everyday maintenance supplies.",
    image: "/images/products/cordless-drill.svg",
    tone: "from-[#263238] to-[#0b5660]",
  },
];

export default function Hero() {
  return (
    <section className="pb-7 pt-6">
      <Container>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#087b8c]">
              Supplies that keep business moving
            </p>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Supplies for work, delivered
            </h1>
          </div>
          <Link className="text-sm font-bold text-[#075367] hover:underline" href="/categories">
            Browse all categories <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {offers.map((offer) => (
            <Link
              className={`group relative isolate flex min-h-44 overflow-hidden rounded-md bg-gradient-to-br ${offer.tone} p-4 text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg`}
              href="/products"
              key={offer.title}
            >
              <div className="relative z-10 flex max-w-[68%] flex-col">
                <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/75">
                  {offer.eyebrow}
                </span>
                <h2 className="mt-2 text-lg font-extrabold leading-tight">{offer.title}</h2>
                <p className="mt-1 text-[11px] text-white/80">{offer.detail}</p>
                <span className="mt-auto pt-4 text-[11px] font-bold underline underline-offset-4">
                  Shop now
                </span>
              </div>
              <div className="absolute -bottom-4 -right-4 h-32 w-32 transition-transform group-hover:scale-105">
                <Image
                  src={offer.image}
                  alt=""
                  fill
                  sizes="128px"
                  className="object-contain mix-blend-screen"
                />
              </div>
              <span className="absolute -right-10 -top-10 -z-10 h-40 w-40 rounded-full border border-white/10" />
            </Link>
          ))}
        </div>
      </Container>
      <div className="mt-7 bg-[#075367] px-4 py-4 text-center text-sm font-bold text-white sm:text-base">
        Tools, parts, and supplies for your business
        <span aria-hidden="true" className="align-super text-[10px]">™</span>
      </div>
    </section>
  );
}
