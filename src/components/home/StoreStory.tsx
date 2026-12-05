import Link from "next/link";
import Container from "@/components/ui/Container";

const storyCards = [
  {
    title: "A broad selection",
    text: "Explore tools, maintenance supplies, safety equipment, and everyday workplace essentials.",
  },
  {
    title: "Made for getting work done",
    text: "Find practical product information to help compare options and plan your next order.",
  },
  {
    title: "Help when you need it",
    text: "Our contact page is the place to start with questions about products or the store.",
  },
];

export default function StoreStory() {
  return (
    <section className="bg-[#f3f5f5] py-10">
      <Container>
        <h2 className="text-2xl font-bold text-slate-900">
          Your destination for business supplies, equipment, and tools
        </h2>
        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-600">
          Find supplies for the workshop, facility, job site, and day-to-day operations. Browse by category, explore product details, and discover helpful guides to make your next project easier to plan.
        </p>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {storyCards.map((card) => (
            <article className="border border-slate-200 bg-white p-4" key={card.title}>
              <h3 className="text-sm font-bold text-[#075367]">{card.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{card.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ExploreMore() {
  const groups = [
    { title: "Safety", links: ["Safety glasses", "Hard hats", "Work gloves", "Protective clothing"] },
    { title: "Tools", links: ["Hand tools", "Power tools", "Cutting tools", "Measuring tools"] },
    { title: "Facility", links: ["Cleaning supplies", "Lighting", "HVAC", "Storage"] },
    { title: "Workshop", links: ["Fasteners", "Abrasives", "Raw materials", "Material handling"] },
    { title: "Shipping", links: ["Packaging", "Labels", "Mailers", "Shipping supplies"] },
  ];

  return (
    <section className="py-9">
      <Container>
        <h2 className="mb-5 text-xl font-bold text-slate-900">Explore more</h2>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-3 text-xs font-bold text-slate-800">{group.title}</h3>
              <ul className="space-y-2">
                {group.links.map((item) => (
                  <li key={item}>
                    <Link className="text-[11px] text-[#075367] hover:underline" href="/categories">{item}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link className="mt-6 inline-block text-xs font-bold text-[#075367] hover:underline" href="/categories">
          See all categories ↓
        </Link>
      </Container>
    </section>
  );
}
