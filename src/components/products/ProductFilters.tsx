import Link from "next/link";
import { getCategories } from "@/lib/catalog";

export default async function ProductFilters({
  currentSlug,
  vertical = false,
}: {
  currentSlug?: string;
  vertical?: boolean;
}) {
  const categories = await getCategories();
  const linkClass = (selected: boolean) =>
    `rounded-full border px-3 py-2 text-sm transition ${
      selected
        ? "border-[#075367] bg-[#075367] font-semibold text-white"
        : "border-slate-200 bg-white text-slate-700 hover:border-[#087b8c] hover:text-[#075367]"
    }`;

  return (
    <nav
      aria-label="Filter by department"
      className={vertical ? "flex flex-col gap-2" : "flex flex-wrap gap-2"}
    >
      <Link
        aria-current={currentSlug ? undefined : "page"}
        className={linkClass(!currentSlug)}
        href="/products"
      >
        All departments
      </Link>
      {categories.map((category) => (
        <Link
          aria-current={currentSlug === category.slug ? "page" : undefined}
          className={linkClass(currentSlug === category.slug)}
          href={`/category/${category.slug}`}
          key={category.slug}
        >
          {category.name}
        </Link>
      ))}
    </nav>
  );
}
