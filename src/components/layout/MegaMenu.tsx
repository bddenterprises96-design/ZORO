import Link from "next/link";
import { categories } from "@/data/categories";

export default function MegaMenu() {
  return (
    <div className="hidden bg-[#f2f5f6] py-3 md:block">
      <nav
        aria-label="Product categories"
        className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-7 gap-y-2 px-6 text-[12px] font-medium text-slate-700"
      >
        <Link className="font-bold text-[#075367]" href="/categories">Shop all</Link>
        {categories.map((category) => (
          <Link className="transition hover:text-[#087b8c]" href={`/category/${category.slug}`} key={category.slug}>
            {category.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}
