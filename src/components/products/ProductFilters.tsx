"use client";

import { useRouter } from "next/navigation";

type CategoryOption = {
  slug: string;
  name: string;
};

export default function ProductFilters({
  categories,
  currentSlug,
  vertical = false,
}: {
  categories: CategoryOption[];
  currentSlug?: string;
  vertical?: boolean;
}) {
  const router = useRouter();

  function selectCategory(slug: string) {
    router.push(slug ? `/category/${encodeURIComponent(slug)}` : "/products");
  }

  return (
    <div className={vertical ? "w-full" : "w-full max-w-sm"}>
      <label className="block text-sm font-semibold text-slate-700">
        <span className="mb-2 block">Choose one department</span>
        <select
          aria-label="Filter by department"
          className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-[#087b8c] focus:ring-2 focus:ring-[#087b8c]/20"
          onChange={(event) => selectCategory(event.currentTarget.value)}
          value={currentSlug ?? ""}
        >
          <option value="">All departments</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
