import Container from "@/components/ui/Container";
import Link from "next/link";

const brands = ["DEWALT", "Milwaukee", "3M", "STANLEY", "Klein Tools", "Honeywell"];

export default function BrandSection() {
  return (
    <section className="py-9">
      <Container>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Brands you trust</h2>
            <p className="mt-1 text-xs text-slate-500">Find products from the names professionals know.</p>
          </div>
          <Link className="text-xs font-semibold text-[#075367] hover:underline" href="/products">See more brands →</Link>
        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          {["Trusted brands", "Manufacturing", "Food Processing", "Contractors", "Agriculture", "Hospitality", "Property Management"].map((item, index) => (
            <Link className={`rounded-full border px-3 py-1 text-[10px] font-semibold ${index === 0 ? "border-[#075367] bg-[#075367] text-white" : "border-slate-300 text-slate-600 hover:border-[#087b8c]"}`} href="/products" key={item}>{item}</Link>
          ))}
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand, index) => (
            <li className="flex h-16 items-center justify-center border border-slate-200 bg-white px-3 text-center text-lg font-black tracking-tight text-slate-700" key={brand}>
              <span className={index === 2 ? "text-red-600" : index === 4 ? "italic" : ""}>{brand}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
