import Link from "next/link";
import { categories } from "@/data/categories";
import Container from "@/components/ui/Container";

const categoryMarks = ["✦", "◉", "▦", "↗", "◇", "⌁", "⌂", "⟳", "⊞", "◌"];

export default function MoreCategories() {
  return (
    <section className="py-9">
      <Container>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">More categories to explore</h2>
          <Link className="text-sm font-bold text-[#075367] hover:underline" href="/categories">Explore all →</Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10">
          {categories.slice(0, 10).map((category, index) => (
            <Link className="group flex flex-col items-center gap-2 rounded-md p-3 text-center hover:bg-slate-100" href={`/category/${category.slug}`} key={category.slug}>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#e6f3f4] text-2xl text-[#087b8c] transition group-hover:bg-[#cce7e9]">{categoryMarks[index]}</span>
              <span className="text-[10px] font-medium leading-tight text-slate-700">{category.name}</span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
