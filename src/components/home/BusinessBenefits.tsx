import Link from "next/link";
import Container from "@/components/ui/Container";

const benefits = [
  {
    title: "Product guidance",
    description: "Get in touch when you need help finding the right supplies.",
    href: "/contact",
    icon: "help",
  },
  {
    title: "Browse by category",
    description: "Explore tools, safety, maintenance, and more.",
    href: "/categories",
    icon: "grid",
  },
  {
    title: "Clear product details",
    description: "Review descriptions and pricing before you choose.",
    href: "/products",
    icon: "details",
  },
  {
    title: "Account access",
    description: "Visit your account area and manage your profile.",
    href: "/account",
    icon: "account",
  },
];

function BenefitIcon({ icon }: { icon: string }) {
  const className = "h-7 w-7";

  if (icon === "grid") {
    return (
      <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
        <rect height="7" rx="1" stroke="currentColor" strokeWidth="1.7" width="7" x="3" y="3" />
        <rect height="7" rx="1" stroke="currentColor" strokeWidth="1.7" width="7" x="14" y="3" />
        <rect height="7" rx="1" stroke="currentColor" strokeWidth="1.7" width="7" x="3" y="14" />
        <rect height="7" rx="1" stroke="currentColor" strokeWidth="1.7" width="7" x="14" y="14" />
      </svg>
    );
  }
  if (icon === "details") {
    return (
      <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
        <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.7" />
        <path d="M14 3v5h5M9 13h6m-6 4h6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
      </svg>
    );
  }
  if (icon === "account") {
    return (
      <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
        <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.7" />
        <path d="M4 21a8 8 0 0 1 16 0" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path d="M4 13v-2a8 8 0 0 1 16 0v2m-16 0v4h4v-6H4m16 2v4h-4v-6h4m-4 6a4 4 0 0 1-4 3h-2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
    </svg>
  );
}

export default function BusinessBenefits() {
  return (
    <section className="bg-[#075367] py-7 text-white">
      <Container>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <Link
              className="flex items-start gap-3 rounded-sm p-2 transition hover:bg-white/10"
              href={benefit.href}
              key={benefit.title}
            >
              <span className="text-cyan-200">
                <BenefitIcon icon={benefit.icon} />
              </span>
              <span>
                <span className="block text-sm font-bold">{benefit.title}</span>
                <span className="mt-1 block text-[11px] leading-relaxed text-white/75">{benefit.description}</span>
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
