import Link from "next/link";
import { navigation } from "@/data/navigation";

export default function Navigation() {
  return (
    <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-7 gap-y-3">
      {navigation.map((item) => (
        <Link
          className="text-[13px] font-semibold text-white/95 transition hover:text-cyan-200"
          href={item.href}
          key={item.href}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
