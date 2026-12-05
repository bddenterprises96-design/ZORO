import Link from "next/link";
import Container from "@/components/ui/Container";

const spotlights = [
  {
    name: "Everyday essentials",
    description: "The tools and supplies you reach for every day.",
    href: "/category/tools-machining",
    style: "from-[#083946] to-[#087b8c]",
    icon: "tool",
  },
  {
    name: "Shipping & packaging",
    description: "Get orders packed and ready to go.",
    href: "/category/shipping-packaging",
    style: "from-[#36534f] to-[#769286]",
    icon: "box",
  },
  {
    name: "Heating equipment",
    description: "Find equipment for comfortable workplaces.",
    href: "/category/heating-cooling",
    style: "from-[#234052] to-[#668591]",
    icon: "fan",
  },
  {
    name: "Facility maintenance",
    description: "Keep your workspace ready for the day.",
    href: "/category/janitorial-cleaning",
    style: "from-[#343f48] to-[#778087]",
    icon: "wrench",
  },
];

function SpotlightIcon({ name }: { name: string }) {
  const sharedProps = {
    "aria-hidden": true as const,
    className: "h-20 w-20 text-white/85 drop-shadow-md transition-transform duration-300 group-hover:scale-110",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.5,
    viewBox: "0 0 64 64",
  };

  if (name === "box") {
    return (
      <svg {...sharedProps}>
        <path d="m8 20 24-12 24 12-24 13L8 20Z" />
        <path d="M8 20v26l24 12 24-12V20M32 33v25M20 14l24 13" />
      </svg>
    );
  }
  if (name === "fan") {
    return (
      <svg {...sharedProps}>
        <circle cx="32" cy="32" r="22" />
        <circle cx="32" cy="32" r="4" />
        <path d="M32 28c-7-8-7-16-2-18 6-2 12 7 6 18m0 4c11-1 18 3 16 9-2 6-13 6-18-3m-4 0c-4 10-11 14-16 10-4-4 1-14 12-16" />
      </svg>
    );
  }
  if (name === "wrench") {
    return (
      <svg {...sharedProps}>
        <path d="M39 10a17 17 0 0 0-19 22L9 43a7 7 0 0 0 10 10l11-11a17 17 0 0 0 22-19l-10 10-10-3-3-10 10-10Z" />
        <circle cx="16" cy="47" r="2" />
      </svg>
    );
  }
  return (
    <svg {...sharedProps}>
      <path d="m12 46 8-8 12 5 17-17-5-12 8-8 8 2 2 8-8 8-12-5-17 17 5 12-8 8-8-2-2-8Z" />
      <path d="m22 37 5 5" />
    </svg>
  );
}

export default function CategoryGrid() {
  return (
    <section className="pb-10 pt-2">
      <Container>
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {spotlights.map((spotlight) => (
            <Link
              className={`group relative isolate flex min-h-40 flex-col justify-end overflow-hidden rounded-sm bg-gradient-to-br ${spotlight.style} p-4 text-white shadow-sm transition hover:shadow-md sm:min-h-44`}
              href={spotlight.href}
              key={spotlight.name}
            >
              <span className="absolute -right-7 -top-8 -z-10 h-40 w-40 rounded-full border border-white/15" />
              <span className="absolute -right-3 bottom-1 opacity-70">
                <SpotlightIcon name={spotlight.icon} />
              </span>
              <span className="relative z-10 max-w-[75%]">
                <span className="block text-base font-extrabold leading-tight sm:text-lg">{spotlight.name}</span>
                <span className="mt-1 block text-[10px] leading-relaxed text-white/80 sm:text-xs">{spotlight.description}</span>
                <span className="mt-3 inline-block text-[10px] font-bold underline underline-offset-4">Shop now →</span>
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
