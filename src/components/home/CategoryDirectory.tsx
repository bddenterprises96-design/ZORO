"use client";

import Link from "next/link";
import { useState } from "react";
import { categories } from "@/data/categories";
import Container from "@/components/ui/Container";

const filters = [
  { label: "Top categories", slugs: categories.slice(0, 12).map((category) => category.slug) },
  { label: "By industry", slugs: categories.map((category) => category.slug) },
  {
    label: "Manufacturing",
    slugs: ["tools-machining", "safety", "vehicle-maintenance", "fasteners", "electrical-supplies", "power-transmission", "storage-workspace", "material-handling", "raw-materials"],
  },
  {
    label: "Food Processing",
    slugs: ["shipping-packaging", "plumbing", "safety", "heating-cooling", "janitorial-cleaning", "food-service", "furniture-decor"],
  },
  {
    label: "Contractors",
    slugs: ["tools-machining", "plumbing", "safety", "vehicle-maintenance", "grounds-outdoor", "heating-cooling", "fasteners", "electrical-supplies", "lighting", "hardware-building"],
  },
  {
    label: "Agriculture",
    slugs: ["tools-machining", "safety", "grounds-outdoor", "vehicle-maintenance", "heating-cooling", "fasteners", "power-transmission", "material-handling"],
  },
  {
    label: "Hospitality",
    slugs: ["shipping-packaging", "plumbing", "safety", "heating-cooling", "storage-workspace", "janitorial-cleaning", "food-service", "furniture-decor"],
  },
  {
    label: "Property Management",
    slugs: ["plumbing", "safety", "heating-cooling", "fasteners", "electrical-supplies", "storage-workspace", "janitorial-cleaning", "lighting", "hardware-building", "furniture-decor"],
  },
];

const categoryItems = [
  ["Hand Tools", "Power Tools and Accessories", "Cutting Tools", "Measuring & Marking Tools"],
  ["Shipping & Packaging Supplies", "Office Essentials", "Paper & Notes", "Toys & Hobbies"],
  ["Pipes, Valves & Fittings", "Faucets", "Plumbing Repair & Maintenance", "Water Heaters"],
  ["Personal Protective Equipment", "Facility & Workplace Safety", "Signs & Labels", "Shop All Safety"],
  ["Automotive Accessories", "Automotive Electrical & Lighting", "Automotive Brakes", "Automotive Service & Shop Tools"],
  ["Lawn & Garden", "Outdoor Furniture & Storage", "Sports Equipment & Recreation", "Outdoor Decor"],
  ["Ventilation", "HVAC and Appliance Controls", "Heating Equipment", "Fans"],
  ["Screws & Bolts", "Washers", "Threaded Inserts", "Anchors"],
  ["Industrial Electrical Controls", "Electrical Connectors", "Wiring Devices", "Wire & Cable"],
  ["Bearings", "Chain", "Motors", "Fluids & Lubricants"],
  ["Shelving & Racks", "Storage Buildings", "Drums & Liquid Storage", "Storage Bins"],
  ["Lifting, Pulling & Positioning", "Carts, Trucks & Dollies", "Casters & Wheels", "Docks"],
  ["Cleaning Supplies", "Cleaning Chemicals", "Trash & Recycling", "Vacuum & Sweepers"],
  ["Security & Surveillance", "Audio", "Computers", "TVs"],
  ["Light Bulbs", "Fluorescent Light Fixtures", "LED Light Fixtures", "Emergency Lighting"],
  ["Grinding Abrasives", "Sanding Abrasives", "Deburring Abrasives & Tools", "Abrasive Accessories"],
  ["Plastics", "Aluminum", "Rubber", "Carbon Steel"],
  ["Food & Beverage", "Appliances", "Food Preparation", "Food Serving Equipment"],
  ["Building Materials", "Doors, Hardware & Components", "Hardware Supplies", "Cabinet & Drawer Hardware"],
  ["Office & School Furniture", "Bedroom Furniture", "Furniture Parts & Repair", "Rugs & Mats"],
];

export default function CategoryDirectory() {
  const [activeFilter, setActiveFilter] = useState(filters[0]);
  const visibleCategories = categories.filter((category) =>
    activeFilter.slugs.includes(category.slug),
  );

  return (
    <section className="py-9">
      <Container>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Shop categories</h2>
            <p className="mt-1 text-sm text-slate-600">Find the right supplies for every job, team, and workspace.</p>
          </div>
          <Link className="text-sm font-bold text-[#075367] hover:underline" href="/categories">View all categories →</Link>
        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              aria-pressed={activeFilter.label === filter.label}
              className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${activeFilter.label === filter.label ? "border-[#075367] bg-[#075367] text-white" : "border-slate-300 bg-white text-slate-700 hover:border-[#087b8c] hover:text-[#075367]"}`}
              key={filter.label}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-5">
          {visibleCategories.map((category) => {
            const index = categories.findIndex((item) => item.slug === category.slug);

            return (
            <article className="border border-slate-200 bg-white" key={category.slug}>
              <h3 className="bg-[#f1f3f4] px-3 py-2 text-[12px] font-bold text-slate-900">
                <Link className="hover:text-[#087b8c]" href={`/category/${category.slug}`}>{category.name}</Link>
              </h3>
              <ul className="space-y-2 px-3 py-3">
                {categoryItems[index % categoryItems.length].map((item) => (
                  <li className="text-[11px] leading-snug text-slate-600" key={item}>
                    <Link className="hover:text-[#087b8c] hover:underline" href={`/category/${category.slug}`}>{item}</Link>
                  </li>
                ))}
              </ul>
              <Link className="block px-3 pb-3 text-[10px] font-bold text-[#075367] hover:underline" href={`/category/${category.slug}`}>Shop all →</Link>
            </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
